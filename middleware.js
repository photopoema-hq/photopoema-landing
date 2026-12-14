import { NextResponse } from "next/server";

// Links cortos con UTM (redirect 302, temporal: se puede cambiar el destino sin que los navegadores lo cacheen).
// Conserva el query string de entrada: parámetros extra se mantienen y, si el link ya trae un utm_*,
// el de entrada gana (p. ej. /hola?utm_medium=correo).
const CORTOS = {
  "/hola": { utm_source: "encuesta", utm_medium: "whatsapp", utm_campaign: "video_vladimir" },
  "/ig": { utm_source: "instagram", utm_medium: "bio" },
  "/tt": { utm_source: "tiktok", utm_medium: "bio" },
  "/is": { utm_source: "instagram", utm_medium: "story", utm_campaign: "video_vladimir" },
};

// Destino de los links cortos. Hoy el formulario vive en "/". Con apertura "/" pasa a ser el sitio y el
// formulario queda en "/lista", para que los enlaces ya enviados (/hola) sigan llevando a la lista de espera.
const DESTINO = process.env.NEXT_PUBLIC_MODO_APERTURA === "1" ? "/lista" : "/";

export function middleware(req) {
  const ruta = req.nextUrl.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const utm = CORTOS[ruta];
  if (!utm) return NextResponse.next();

  const destino = new URL(DESTINO, req.nextUrl.origin);
  for (const [k, v] of Object.entries(utm)) destino.searchParams.set(k, v);
  for (const [k, v] of req.nextUrl.searchParams) destino.searchParams.set(k, v);

  const res = NextResponse.redirect(destino, 302);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/hola", "/hola/", "/ig", "/ig/", "/tt", "/tt/", "/is", "/is/", "/HOLA", "/IG", "/TT", "/IS"],
};
