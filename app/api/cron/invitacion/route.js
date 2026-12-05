import { dbReady, supa } from "../../../../lib/server";
import { enviarInvitacion } from "../../../../lib/invitacion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Invitación A-018: envía UN correo por ejecución (el siguiente 'aprobado' por orden).
// Se dispara a mano desde Vercel → Cron Jobs → Run, con pausas entre ejecuciones.
// La lista vive en Supabase (tabla invitaciones), nunca en el repo.
// Freno: no envía si ya hay más de 2 rebotes o alguna queja.
const enc = encodeURIComponent;

export async function GET(req) {
  const auth = req.headers.get("authorization") || "";
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) return new Response("no", { status: 401 });
  if (!dbReady()) return Response.json({ ok: false, db: false }, { status: 500 });

  const malos = await supa("invitaciones?select=estado&estado=in.(rebotado,queja)");
  if (!malos.ok) return Response.json({ ok: false, paso: "freno" }, { status: 500 });
  const rebotes = malos.data.filter((x) => x.estado === "rebotado").length;
  const quejas = malos.data.filter((x) => x.estado === "queja").length;
  if (rebotes > 2 || quejas > 0) return Response.json({ ok: false, detenido: true, rebotes, quejas });

  const sig = await supa("invitaciones?select=id,email,es_prueba&estado=eq.aprobado&order=orden.asc&limit=1");
  if (!sig.ok) return Response.json({ ok: false, paso: "siguiente" }, { status: 500 });
  if (!sig.data.length) return Response.json({ ok: true, pendientes: 0 });
  const fila = sig.data[0];
  const email = String(fila.email).trim().toLowerCase();

  // Reverifica justo antes de enviar: quien ya se registró no recibe la invitación.
  if (!fila.es_prueba) {
    const l = await supa(`leads?select=id&email=eq.${enc(email)}&limit=1`);
    if (!l.ok) return Response.json({ ok: false, paso: "leads" }, { status: 500 });
    if (l.data.length) {
      await supa(`invitaciones?id=eq.${fila.id}`, { method: "PATCH", body: JSON.stringify({ estado: "omitido_lead" }) });
      return Response.json({ ok: true, omitido: fila.id });
    }
  }

  // Marca 'enviando' antes de llamar a Resend: dos ejecuciones simultáneas no duplican el correo.
  const lock = await supa(`invitaciones?id=eq.${fila.id}&estado=eq.aprobado`, {
    method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify({ estado: "enviando" }),
  });
  if (!lock.ok || !lock.data.length) return Response.json({ ok: false, ocupado: true });

  const m = await enviarInvitacion(email);
  await supa(`invitaciones?id=eq.${fila.id}`, {
    method: "PATCH",
    body: JSON.stringify(m.ok
      ? { estado: "enviado", email_id: m.id || null, enviado_at: new Date().toISOString() }
      : { estado: "error", error: `resend ${m.status}` }),
  });
  const quedan = await supa("invitaciones?select=id&estado=eq.aprobado");
  return Response.json({ ok: m.ok, id: fila.id, status: m.status, quedan: quedan.ok ? quedan.data.length : null });
}
