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

const DIA = 86400000;
const UMBRAL_DIA = 60;   // aviso a PMO: >60 envíos/día dos días seguidos (tope Free = 100/día)
const TOPE_DIA = 100;

// Agrupa leads ACTIVOS por origen: "utm_source / utm_medium / utm_campaign" o, sin UTM, source (directo/referral).
function conteoOrigen(filas, desdeMs = 0) {
  const m = new Map();
  for (const f of filas) {
    if (f.estado !== "activo") continue;
    if (desdeMs && !(Date.parse(f.created_at) >= desdeMs)) continue;
    const k = f.utm_source
      ? [f.utm_source, f.utm_medium || "-", f.utm_campaign || "-"].map((x) => String(x).toLowerCase()).join(" / ")
      : `${f.source || "directo"} (sin UTM)`;
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

// Uso de Resend por día UTC (como lo cuenta Resend). Alerta si hay 2 días seguidos > UMBRAL_DIA.
function resumenUso(dias) {
  const ds = [...dias].sort((a, b) => a.dia_utc.localeCompare(b.dia_utc));
  const total = ds.reduce((s, d) => s + Number(d.envios || 0), 0);
  const max = ds.reduce((m, d) => (Number(d.envios) > Number(m.envios || 0) ? d : m), {});
  let alerta = false;
  for (let i = 1; i < ds.length; i++) {
    const seguidos = Date.parse(ds[i].dia_utc) - Date.parse(ds[i - 1].dia_utc) === DIA;
    if (seguidos && ds[i].envios > UMBRAL_DIA && ds[i - 1].envios > UMBRAL_DIA) alerta = true;
  }
  return { total, max, alerta, dias: ds };
}

function textoUso(uso) {
  if (!uso.ok || !Array.isArray(uso.data)) return ["Uso de Resend: no disponible (error al leer la bitácora)."];
  const u = resumenUso(uso.data);
  return [
    `Uso de Resend, toda la cuenta (landing + tienda), últimos 7 días por día UTC (Resend reinicia a las 18:00 CDMX):`,
    `  · Total: ${u.total} correos · Máximo en un día: ${u.max.envios ?? 0}${u.max.dia_utc ? ` (${u.max.dia_utc})` : ""} de ${TOPE_DIA} (plan Free)`,
    ...u.dias.map((d) => `  · ${d.dia_utc}: ${d.envios}${d.rebotes ? ` · rebotes ${d.rebotes}` : ""}${d.quejas ? ` · quejas ${d.quejas}` : ""}`),
    u.alerta
      ? `  ⚠️ ALERTA: 2 días seguidos con más de ${UMBRAL_DIA} correos. Avisar a PMO: contratar Resend Pro antes de topar ${TOPE_DIA}/día.`
      : `  Sin alerta (umbral: más de ${UMBRAL_DIA} al día dos días seguidos).`,
    "  Nota: cuenta correos con evento de entrega, rebote o queja; la medición empezó el 4-dic-2026.",
  ];
}

const lineas = (pares) => (pares.length ? pares.map(([k, n]) => `  · ${k}: ${n}`) : ["  · (ninguno)"]);

export async function GET(req) {
  const cron = process.env.CRON_SECRET;
  if (!cron || req.headers.get("authorization") !== `Bearer ${cron}`) return new Response("no", { status: 401 });
  if (!dbReady() || !env.resendKey) return Response.json({ ok: false, motivo: "sin configuración" }, { status: 500 });

  const filas = await supa(`leads_export?select=${COLUMNAS.join(",")}`);
  const ahora = Date.now();
  const desde7 = new Date(ahora - 7 * DIA).toISOString().slice(0, 10);
  const uso = await supa(`correo_uso_diario?select=dia_utc,envios,rebotes,quejas&dia_utc=gte.${desde7}&order=dia_utc`);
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
    "Leads activos por origen (utm_source / utm_medium / utm_campaign):",
    ...lineas(conteoOrigen(filas.data)),
    "",
    "Nuevos activos de los últimos 7 días, por origen:",
    ...lineas(conteoOrigen(filas.data, ahora - 7 * DIA)),
    "",
    ...textoUso(uso),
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
