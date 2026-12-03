import { dbReady, supa } from "../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Cron diario (vercel.json): mantiene activo el proyecto Supabase Free y purga hashes de IP de más de 30 días.
export async function GET(req) {
  const cron = process.env.CRON_SECRET;
  if (cron && req.headers.get("authorization") !== `Bearer ${cron}`) return new Response("no", { status: 401 });
  if (!dbReady()) return Response.json({ ok: true, db: false });
  const limite = new Date(Date.now() - 30 * 86400000).toISOString();
  const ping = await supa("leads?select=id&limit=1");
  const purga = await supa(`leads?ip_hash=not.is.null&created_at=lt.${encodeURIComponent(limite)}`, {
    method: "PATCH",
    body: JSON.stringify({ ip_hash: null, user_agent: null }),
  });
  return Response.json({ ok: ping.ok && purga.ok });
}
