// Configuración del sitio completo (esqueleto). El modo apertura se activa el día del lanzamiento con
// NEXT_PUBLIC_MODO_APERTURA=1 (solo con el sí de Vladimir). Mientras tanto, el botón principal lleva al
// formulario "avísame" y los textos pendientes se ven con la marca de borrador (solo en vista previa).
export const APERTURA = process.env.NEXT_PUBLIC_MODO_APERTURA === "1";
export const BORRADOR = !APERTURA;
// Tienda en tienda.photopoema.com. Mientras no esté activa (sin modo apertura), el botón sigue llevando al "avísame".
export const URL_CREAR = process.env.NEXT_PUBLIC_URL_CREAR || "https://tienda.photopoema.com/crear";
export const CTA = APERTURA
  ? { texto: "Crear mi pieza", href: URL_CREAR }
  : { texto: "Avísame", href: "/?utm_source=sitio&utm_medium=boton" };
export { MENU as NAV } from "../../brand/links";

// Costo de la zona B: vacío hasta que Vladimir lo apruebe. Con valor (por ejemplo "90") el texto lo muestra.
export const ZONE_B_COSTO = process.env.NEXT_PUBLIC_ZONE_B_COSTO || "";
