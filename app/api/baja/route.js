import { dbReady, supa, firmaValida, env } from "../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function darDeBaja(id, t) {
  if (!dbReady() || !/^[0-9a-f-]{36}$/i.test(id || "") || !firmaValida(id, t)) return false;
  const r = await supa(`leads?id=eq.${id}`, {
    method: "PATCH",
    body: JSON.stringify({ estado: "baja", unsubscribed_at: new Date().toISOString() }),
  });
  return r.ok;
}

export async function GET(req) {
  const u = new URL(req.url);
  const ok = await darDeBaja(u.searchParams.get("id"), u.searchParams.get("t"));
  return Response.redirect(`${env.site.replace(/\/$/, "")}/baja?${ok ? "ok=1" : "error=1"}`, 303);
}

// One-click (RFC 8058) desde el cliente de correo
export async function POST(req) {
  const u = new URL(req.url);
  const ok = await darDeBaja(u.searchParams.get("id"), u.searchParams.get("t"));
  return new Response(null, { status: ok ? 200 : 400 });
}
