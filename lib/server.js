import crypto from "node:crypto";

export const env = {
  supaUrl: process.env.SUPABASE_URL,
  supaKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  resendKey: process.env.RESEND_API_KEY,
  from: process.env.MAIL_FROM || "photopoema <info@photopoema.com>",
  replyTo: process.env.MAIL_REPLY_TO || "info@photopoema.com",
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://photopoema.com",
  secret: process.env.UNSUBSCRIBE_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  salt: process.env.IP_SALT || process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  consentVersion: process.env.CONSENT_VERSION || "landing-v0.2-2026-12-03",
};

export const dbReady = () => Boolean(env.supaUrl && env.supaKey);

export async function supa(path, init = {}) {
  const r = await fetch(`${env.supaUrl}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: env.supaKey,
      ...(env.supaKey.startsWith("eyJ") ? { Authorization: `Bearer ${env.supaKey}` } : {}),
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
  const text = await r.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { ok: r.ok, status: r.status, data };
}

export const hashIp = (ip) => crypto.createHash("sha256").update(`${env.salt}:${ip}`).digest("hex").slice(0, 32);

export const firma = (id) => crypto.createHmac("sha256", env.secret).update(String(id)).digest("base64url").slice(0, 32);

export function firmaValida(id, t) {
  if (!env.secret || !id || !t) return false;
  const a = Buffer.from(firma(id));
  const b = Buffer.from(String(t));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function correoBienvenida({ id, nombre, email }) {
  if (!env.resendKey) return { skipped: true };
  const primer = esc(nombre.split(" ")[0]);
  const baja = `${env.site}/api/baja?id=${encodeURIComponent(id)}&t=${firma(id)}`;
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#F4F0E6;font-family:Montserrat,Helvetica,Arial,sans-serif;color:#180050">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" style="max-width:520px;background:#ffffff;border-radius:18px;overflow:hidden">
<tr><td style="height:4px;background:linear-gradient(90deg,#2E0466,#F60E7E,#FD6540,#FE9F27);background-color:#F60E7E"></td></tr>
<tr><td align="center" style="padding:28px 28px 8px"><img src="${env.site}/pluma-email.png" width="56" height="81" alt="" style="display:block"><div style="font-size:26px;font-weight:600;margin-top:8px">photopoema</div></td></tr>
<tr><td style="padding:12px 32px 8px;font-size:17px;line-height:1.6">
<p style="margin:0 0 14px;font-size:22px;font-weight:700">¡Gracias, ${primer}!</p>
<p style="margin:0 0 14px">Ya estás en la lista de photopoema. Hay recuerdos que merecen un poema, y muy pronto podrás regalarlos.</p>
<p style="margin:0 0 14px">Te escribiremos en cuanto abramos. Mientras tanto, no tienes que hacer nada más.</p>
<p style="margin:18px 0 0;font-family:Georgia,serif;font-style:italic;color:#4A3F66">Mirar, escribir, guardar.</p>
</td></tr>
<tr><td style="padding:22px 32px 28px;font-size:12px;line-height:1.6;color:#4A3F66">
Recibiste este correo porque te registraste en photopoema.com. Si ya no quieres recibir mensajes, <a href="${baja}" style="color:#180050;font-weight:600">date de baja aquí</a>.<br>
Responsable: Vladimir Alcides Diana Zavala (photopoema) · <a href="${env.site}/privacidad" style="color:#180050">Aviso de privacidad</a> · info@photopoema.com
</td></tr></table></td></tr></table></body></html>`;
  const text = `¡Gracias, ${nombre.split(" ")[0]}!\n\nYa estás en la lista de photopoema. Te escribiremos en cuanto abramos.\n\nDarte de baja: ${baja}\nAviso de privacidad: ${env.site}/privacidad`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.from,
      to: [email],
      reply_to: env.replyTo,
      subject: `Gracias, ${nombre.split(" ")[0]}: ya estás en la lista de photopoema`,
      html,
      text,
      headers: { "List-Unsubscribe": `<${baja}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    }),
  });
  return { ok: r.ok, status: r.status };
}
