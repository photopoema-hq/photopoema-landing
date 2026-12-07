import { env, dbReady, supa, hashIp, correoBienvenida } from "../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const memoria = new Map(); // primera barrera por instancia
const VENTANA_MS = 10 * 60 * 1000;
const MAX_POR_VENTANA = 5;

const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const corta = (v, n) => String(v ?? "").trim().slice(0, n);

function normalizaWhatsApp(v) {
  const d = String(v || "").replace(/\D/g, "");
  if (!d) return "";
  if (d.length === 10) return "+52" + d;
  if (d.length === 12 && d.startsWith("52")) return "+" + d;
  if (d.length === 13 && d.startsWith("521")) return "+52" + d.slice(3);
  return null;
}

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return json({ status: "error" }, 400); }

  // honeypot o envío demasiado rápido: respuesta igual a éxito, sin guardar
  // (acepta el nombre anterior "empresa" durante la transición de despliegue)
  const trampa = corta(b.ref_extra, 200) || corta(b.empresa, 200);
  const rapido = typeof b.t === "number" && b.t < 1500;
  if (trampa || rapido) {
    // se registra solo el motivo, sin ningún dato personal
    console.warn("lead_descartado", JSON.stringify({ motivo: trampa ? "honeypot" : "demasiado_rapido", t: typeof b.t === "number" ? Math.round(b.t) : null }));
    return json({ status: "ok" });
  }

  const nombre = corta(b.nombre, 80).replace(/\s+/g, " ");
  const email = corta(b.email, 160).toLowerCase();
  const whatsapp = normalizaWhatsApp(b.whatsapp);
  const errores = {};
  if (nombre.length < 2) errores.nombre = "Escribe tu nombre, por favor.";
  if (!EMAIL_RE.test(email)) errores.email = "Revisa tu correo. Debe verse así: nombre@correo.com";
  if (whatsapp === null) errores.whatsapp = "Escribe los 10 números de tu celular, sin el +52.";
  if (b.consent !== true) errores.consent = "Para avisarte necesitamos que aceptes el aviso de privacidad.";
  if (Object.keys(errores).length) return json({ status: "invalido", errores }, 400);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "0.0.0.0";
  const ipHash = hashIp(ip);
  const ahora = Date.now();
  const lista = (memoria.get(ipHash) || []).filter((t) => ahora - t < VENTANA_MS);
  if (lista.length >= MAX_POR_VENTANA) return json({ status: "limite" }, 429);
  lista.push(ahora);
  memoria.set(ipHash, lista);

  // Modo demostración (URL de prueba sin base de datos conectada)
  if (!dbReady()) return json({ status: "ok", demo: true });

  // límite persistente por IP
  const desde = new Date(ahora - VENTANA_MS).toISOString();
  const rl = await supa(`leads?select=id&ip_hash=eq.${ipHash}&created_at=gte.${encodeURIComponent(desde)}&limit=${MAX_POR_VENTANA}`);
  if (rl.ok && Array.isArray(rl.data) && rl.data.length >= MAX_POR_VENTANA) return json({ status: "limite" }, 429);

  const fila = {
    nombre,
    email,
    whatsapp: whatsapp || null,
    consent_at: new Date().toISOString(),
    consent_version: env.consentVersion,
    marketing_opt_in: b.novedades === true,
    source: corta(b.utm_source, 100) || (b.referrer ? "referral" : "directo"),
    utm_source: corta(b.utm_source, 100) || null,
    utm_medium: corta(b.utm_medium, 100) || null,
    utm_campaign: corta(b.utm_campaign, 150) || null,
    utm_content: corta(b.utm_content, 150) || null,
    utm_term: corta(b.utm_term, 150) || null,
    referrer: corta(b.referrer, 500) || null,
    page: corta(b.page, 500) || null,
    ip_hash: ipHash,
    user_agent: corta(req.headers.get("user-agent"), 300) || null,
  };

  const ins = await supa("leads", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(fila) });

  if (ins.status === 409) {
    // ya existe: si estaba de baja, se reactiva con el nuevo consentimiento; nunca se revelan datos
    const ex = await supa(`leads?select=id,estado&email=eq.${encodeURIComponent(email)}`);
    const prev = Array.isArray(ex.data) ? ex.data[0] : null;
    if (prev && prev.estado === "baja") {
      await supa(`leads?id=eq.${prev.id}`, {
        method: "PATCH",
        body: JSON.stringify({ estado: "activo", unsubscribed_at: null, nombre, whatsapp: fila.whatsapp, consent_at: fila.consent_at, consent_version: fila.consent_version, marketing_opt_in: fila.marketing_opt_in }),
      });
      const m = await correoBienvenida({ id: prev.id, nombre, email }).catch(() => null);
      if (m && m.ok) await supa(`leads?id=eq.${prev.id}`, { method: "PATCH", body: JSON.stringify({ welcome_sent_at: new Date().toISOString(), welcome_email_id: m.id || null }) });
      return json({ status: "ok" });
    }
    console.warn("lead_descartado", JSON.stringify({ motivo: "duplicado" }));
    return json({ status: "duplicado" });
  }
  if (!ins.ok) {
    console.error("lead insert failed", ins.status);
    return json({ status: "error" }, 500);
  }

  const lead = Array.isArray(ins.data) ? ins.data[0] : ins.data;
  try {
    const m = await correoBienvenida({ id: lead.id, nombre, email });
    // welcome_sent_at = Resend lo ACEPTÓ (no "entregado"); la entrega llega por /api/resend-webhook
    if (m && m.ok) await supa(`leads?id=eq.${lead.id}`, { method: "PATCH", body: JSON.stringify({ welcome_sent_at: new Date().toISOString(), welcome_email_id: m.id || null }) });
  } catch (e) {
    console.error("welcome mail failed");
  }
  return json({ status: "ok" });
}

export function GET() {
  return json({ status: "metodo_no_permitido" }, 405);
}
