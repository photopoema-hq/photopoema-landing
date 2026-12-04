import { dbReady, supa, enviarCorreo, env } from "../../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Cron semanal (vercel.json, lunes): CSV de respaldo de leads a info@photopoema.com.
// Protegido con CRON_SECRET (Vercel lo manda como "Authorization: Bearer <CRON_SECRET>").
const COLUMNAS = [
  "created_at", "nombre", "email", "whatsapp", "estado", "marketing_opt_in",
  "source", "utm_source", "utm_medium", "utm_campaign", "utm_content", "referrer", "page",
  "consent_at", "consent_version", "unsubscribed_at",
  "welcome_sent_at", "welcome_delivered_at", "bounced_at", "complained_at",
];

const celda = (v) => {
  if (v === null || v === undefined) return "";
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // evita inyección de fórmulas al abrir en Excel/Sheets
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req) {
  const cron = process.env.CRON_SECRET;
  if (!cron || req.headers.get("authorization") !== `Bearer ${cron}`) return new Response("no", { status: 401 });
  if (!dbReady() || !env.resendKey) return Response.json({ ok: false, motivo: "sin configuración" }, { status: 500 });

  const filas = await supa(`leads_export?select=${COLUMNAS.join(",")}`);
  const resumen = await supa("leads_resumen?select=*");
  if (!filas.ok || !Array.isArray(filas.data)) return Response.json({ ok: false, motivo: "db" }, { status: 500 });

  const csv = "﻿" + [COLUMNAS.join(","), ...filas.data.map((f) => COLUMNAS.map((c) => celda(f[c])).join(","))].join("\r\n");
  const r0 = (Array.isArray(resumen.data) && resumen.data[0]) || {};
  const hoy = new Date().toLocaleDateString("es-MX", { timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit" }).split("/").reverse().join("-");

  const texto = [
    `Respaldo semanal de leads de photopoema.com (${hoy}).`,
    "",
    `Activos: ${r0.activos ?? "?"}`,
    `Bajas: ${r0.bajas ?? "?"}`,
    `Rebotados: ${r0.rebotados ?? "?"}`,
    `Quejas (spam): ${r0.quejas ?? "?"}`,
    `Total de registros: ${r0.total ?? filas.data.length}`,
    "",
    "El conteo oficial de leads es el de Activos. El CSV adjunto contiene datos personales: no lo reenvíes fuera del equipo.",
  ].join("\n");

  const m = await enviarCorreo({
    to: ["info@photopoema.com"],
    subject: `photopoema · respaldo semanal de leads · ${hoy} · ${r0.activos ?? "?"} activos`,
    text: texto,
    attachments: [{ filename: `photopoema-leads-${hoy}.csv`, content: Buffer.from(csv, "utf8").toString("base64") }],
  });
  return Response.json({ ok: m.ok, filas: filas.data.length });
}
