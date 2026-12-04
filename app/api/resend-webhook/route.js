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
  const para = (Array.isArray(d.to) ? d.to[0] : d.to || "").toLowerCase().trim();
  const emailId = d.email_id || d.id || "";

  const cambios = { last_mail_event: tipo, last_mail_event_at: cuando };
  if (tipo === "email.delivered") cambios.welcome_delivered_at = cuando;
  else if (tipo === "email.bounced") Object.assign(cambios, { estado: "rebotado", bounced_at: cuando });
  else if (tipo === "email.complained") Object.assign(cambios, { estado: "queja", complained_at: cuando });
  else return Response.json({ ok: true, ignorado: tipo || null });

  // Primero por id del correo; si no hay coincidencia, por destinatario.
  let r = { ok: false, data: [] };
  if (emailId) r = await supa(`leads?welcome_email_id=eq.${enc(emailId)}`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(cambios) });
  if ((!r.ok || !Array.isArray(r.data) || r.data.length === 0) && para) {
    // Respaldo solo para leads anteriores al webhook (sin welcome_email_id); evita que otros correos
    // (p. ej. el CSV semanal a info@) toquen un lead por coincidir el destinatario.
    r = await supa(`leads?email=eq.${enc(para)}&welcome_email_id=is.null`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(cambios) });
  }
  if (!r.ok) {
    console.error("webhook update failed", r.status);
    return new Response("db", { status: 500 }); // Resend reintenta
  }
  return Response.json({ ok: true, tipo, filas: Array.isArray(r.data) ? r.data.length : 0 });
}
