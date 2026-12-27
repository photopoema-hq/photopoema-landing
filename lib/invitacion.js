import { env, enviarCorreo } from "./server";
import { TIENDA } from "./tienda";

// Invitación por correo a contactos de la encuesta (A-018). Mismo diseño que el correo de bienvenida.
// Texto aprobado: claude/A-018_Instrucciones_CHAT4_Envio_Invitacion_Form_5dic_v1.md (sección 3).
export const ASUNTO = "Gracias por tu ayuda con photopoema";

export function htmlInvitacion() {
  const s = env.site;
  const video = `${s}/video?utm_source=encuesta&utm_medium=correo&utm_campaign=video_vladimir`;
  const registro = `${s}/hola?utm_medium=correo`;
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ASUNTO}</title></head>
<body style="margin:0;background:#ffffff;font-family:Montserrat,Helvetica,Arial,sans-serif;color:#180050">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" style="max-width:520px;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #ECE7F3;box-shadow:0 12px 36px -16px rgba(46,4,102,.28)">
<tr><td align="center" style="padding:28px 28px 8px"><img src="${s}/logo-email.png" width="59" height="84" alt="photopoema" style="display:block"><div style="font-size:26px;font-weight:600;margin-top:8px">photopoema</div></td></tr>
<tr><td style="padding:12px 32px 8px;font-size:17px;line-height:1.6">
<p style="margin:0 0 14px">Hola 🪶</p>
<p style="margin:0 0 14px">Gracias por responder nuestra encuesta sobre photopoema y por dejarnos tu correo para enterarte del lanzamiento.</p>
<p style="margin:0 0 14px">Te dejamos un video corto, de menos de un minuto, para contarte de qué se trata:</p>
</td></tr>
<tr><td align="center" style="padding:4px 32px 6px"><a href="${video}" style="text-decoration:none"><img src="${s}/email/invitacion-video.jpg" width="240" height="373" alt="▶ Ver el video de photopoema (menos de 1 min)" style="display:block;width:240px;max-width:100%;height:auto;border-radius:14px;border:0"></a></td></tr>
<tr><td align="center" style="padding:6px 32px 8px;font-size:15px"><a href="${video}" style="color:#180050;font-weight:600">▶ Ver el video</a></td></tr>
<tr><td style="padding:12px 32px 8px;font-size:17px;line-height:1.6">
<p style="margin:0 0 14px">Si quieres ser de los primeros en saberlo, deja tus datos aquí:<br>👉 <a href="${registro}" style="color:#180050;font-weight:700">photopoema.com/hola</a></p>
<p style="margin:0 0 14px">Gracias por tu ayuda, de verdad 💜</p>
<p style="margin:0">Vladimir<br>photopoema</p>
</td></tr>
<tr><td style="padding:22px 32px 28px;font-size:12px;line-height:1.6;color:#4A3F66">
Recibiste este correo porque respondiste nuestra encuesta y nos dejaste tu correo para enterarte del lanzamiento. Si prefieres que no te escribamos más, responde "no" a este correo y listo.<br>
Responsable: photopoema · <a href="${TIENDA}/privacidad" style="color:#180050">Aviso de privacidad</a> · info@photopoema.com
</td></tr></table></td></tr></table></body></html>`;
  const text = `Hola 🪶

Gracias por responder nuestra encuesta sobre photopoema y por dejarnos tu correo para enterarte del lanzamiento.

Te dejamos un video corto, de menos de un minuto, para contarte de qué se trata:
▶ ${video}

Si quieres ser de los primeros en saberlo, deja tus datos aquí:
👉 ${registro}

Gracias por tu ayuda, de verdad 💜

Vladimir
photopoema

—
Si prefieres que no te escribamos más, responde "no" a este correo y listo.
Aviso de privacidad: ${TIENDA}/privacidad`;
  return { html, text };
}

export function enviarInvitacion(email) {
  const { html, text } = htmlInvitacion();
  return enviarCorreo({
    to: [email],
    subject: ASUNTO,
    html,
    text,
    headers: { "List-Unsubscribe": "<mailto:info@photopoema.com?subject=no>" },
    tags: [{ name: "campana", value: "invitacion_encuesta" }],
  });
}
