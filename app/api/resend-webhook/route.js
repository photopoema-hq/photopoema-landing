import crypto from "node:crypto";
import { dbReady, supa } from "../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Webhook de Resend (firmado con Svix). Eventos: email.delivered, email.bounced, email.complained.
// rebotado / queja dejan de contar como lead activo.
const TOLERANCIA_S = 5 * 60;

function firmaSvixValida(secreto, id, ts, firmas, cuerpo) {
  if (!secreto || !id || !ts || !firmas) return false;
  const ahora = Math.floor(Date.now() / 1000);
  if (!/^\d+$/.test(ts) || Math.abs(ahora - Number(ts)) > TOLERANCIA_S) return false;
  const clave = Buffer.from(secreto.replace(/^whsec_/, ""), "base64");
  const esperada = crypto.createHmac("sha256", clave).update(`${id}.${ts}.${cuerpo}`).digest("base64");
  const e = Buffer.from(esperada);
  return firmas.split(" ").some((f) => {
    const v = f.split(",")[1] || "";
    const b = Buffer.from(v);
    return b.length === e.length && crypto.timingSafeEqual(b, e);
  });
}

const enc = encodeURIComponent;

export async function POST(req) {
  const cuerpo = await req.text();
  const ok = firmaSvixValida(
    process.env.RESEND_WEBHOOK_SECRET,
    req.headers.get("svix-id"),
    req.headers.get("svix-timestamp"),
    req.headers.get("svix-signature"),
    cuerpo,
  );
  if (!ok) return new Response("firma inválida", { status: 401 });
  if (!dbReady()) return Response.json({ ok: true, db: false });

  let ev;
  try { ev = JSON.parse(cuerpo); } catch { return new Response("json", { status: 400 }); }
  const tipo = ev && ev.type;
  const d = (ev && ev.data) || {};
  const cuando = ev.created_at || new Date().toISOString();
  const emailId = d.email_id || d.id || "";

  const cambios = { last_mail_event: tipo, last_mail_event_at: cuando };
  if (tipo === "email.delivered") cambios.welcome_delivered_at = cuando;
  else if (tipo === "email.bounced") Object.assign(cambios, { estado: "rebotado", bounced_at: cuando });
  else if (tipo === "email.complained") Object.assign(cambios, { estado: "queja", complained_at: cuando });
  else return Response.json({ ok: true, ignorado: tipo || null });

  // 1) Bitácora de uso (toda la cuenta: landing y tienda). Sin destinatario ni asunto.
  //    Idempotente: (email_id, tipo) es la llave; los reintentos se ignoran.
  if (emailId) {
    const b = await supa("correo_eventos?on_conflict=email_id,tipo", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({ email_id: emailId, tipo, remitente: String(d.from || "").slice(0, 200) || null, evento_at: cuando }),
    });
    if (!b.ok) console.error("webhook bitacora failed", b.status); // no bloquea el resto
  }

  // 2) Lead: SOLO por id del correo de bienvenida. Ya no se cruza por dirección, así que un
  //    correo de la tienda (códigos de acceso) o el CSV a info@ nunca cambia el estado de un lead.
  if (!emailId) return Response.json({ ok: true, tipo, filas: 0 });

  // 2b) Invitación A-018 (tabla invitaciones), también solo por id del correo.
  const inv = tipo === "email.delivered" ? { entregado_at: cuando }
    : tipo === "email.bounced" ? { estado: "rebotado", rebotado_at: cuando }
    : { estado: "queja", queja_at: cuando };
  const ri = await supa(`invitaciones?email_id=eq.${enc(emailId)}`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify(inv) });
  if (!ri.ok) console.error("webhook invitaciones failed", ri.status); // no bloquea el resto

  const r =await supa(`leads?welcome_email_id=eq.${enc(emailId)}`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(cambios) });
  if (!r.ok) {
    console.error("webhook update failed", r.status);
    return new Response("db", { status: 500 }); // Resend reintenta
  }
  return Response.json({ ok: true, tipo, filas: Array.isArray(r.data) ? r.data.length : 0 });
}
