import { env, hashIp, enviarCorreo } from "../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const memoria = new Map();
const VENTANA_MS = 10 * 60 * 1000;
const MAX_POR_VENTANA = 3;

const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
// una sola línea, sin saltos que permitan inyectar encabezados
const linea = (v, n) => String(v ?? "").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const texto = (v, n) => String(v ?? "").replace(/\r\n?/g, "\n").trim().slice(0, n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return json({ status: "error" }, 400); }

  // honeypot o envío demasiado rápido: se responde como éxito, sin enviar nada
  const trampa = linea(b.ref_extra, 200);
  const rapido = typeof b.t === "number" && b.t < 2000;
  if (trampa || rapido) {
    console.warn("contacto_descartado", JSON.stringify({ motivo: trampa ? "honeypot" : "demasiado_rapido" }));
    return json({ status: "ok" });
  }

  const nombre = linea(b.nombre, 80);
  const email = linea(b.email, 160).toLowerCase();
  const pedido = linea(b.pedido, 40);
  const mensaje = texto(b.mensaje, 2000);
  const errores = {};
  if (nombre.length < 2) errores.nombre = "Escribe tu nombre, por favor.";
  if (!EMAIL_RE.test(email)) errores.email = "Revisa tu correo. Debe verse así: nombre@correo.com";
  if (mensaje.length < 10) errores.mensaje = "Cuéntanos un poco más para poder ayudarte.";
  if ((mensaje.match(/https?:\/\//gi) || []).length > 2) errores.mensaje = "Quita los enlaces del mensaje, por favor.";
  if (Object.keys(errores).length) return json({ status: "invalido", errores }, 400);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "0.0.0.0";
  const ipHash = hashIp(ip);
  const ahora = Date.now();
  const lista = (memoria.get(ipHash) || []).filter((t) => ahora - t < VENTANA_MS);
  if (lista.length >= MAX_POR_VENTANA) return json({ status: "limite" }, 429);
  lista.push(ahora);
  memoria.set(ipHash, lista);

  // El destinatario vive solo en el servidor (CONTACTO_DESTINO); nunca viaja al navegador ni lo elige el visitante.
  const destino = process.env.CONTACTO_DESTINO || env.replyTo;
  if (!env.resendKey) return json({ status: "ok", demo: true });

  const html = `<p><strong>Nombre:</strong> ${esc(nombre)}<br><strong>Correo:</strong> ${esc(email)}<br><strong>Pedido:</strong> ${esc(pedido || "—")}</p><p style="white-space:pre-wrap">${esc(mensaje)}</p>`;
  const r = await enviarCorreo({
    to: [destino],
    reply_to: email, // al responder en el buzón, la respuesta va al visitante
    subject: `[Contacto sitio] ${nombre}${pedido ? ` · pedido ${pedido}` : ""}`,
    html,
    text: `Nombre: ${nombre}\nCorreo: ${email}\nPedido: ${pedido || "—"}\n\n${mensaje}`,
  }).catch(() => ({ ok: false }));
  if (!r.ok) { console.error("contacto envio fallo", r.status); return json({ status: "error" }, 502); }
  return json({ status: "ok" });
}

export function GET() {
  return json({ status: "metodo_no_permitido" }, 405);
}
