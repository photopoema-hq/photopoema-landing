import { TIENDA } from "../../lib/tienda";

// Menú y pie. Los textos legales, Garantía y Envíos están en la tienda.
export const NAV = [
  { texto: "Cómo funciona", href: "/como-funciona" },
  { texto: "Garantía y preguntas", href: `${TIENDA}/garantia` },
  { texto: "Envíos y entrega", href: `${TIENDA}/envios` },
  { texto: "Contacto", href: "/contacto" },
];
export const PIE = [
  ...NAV,
  { texto: "Términos y condiciones", href: `${TIENDA}/terminos` },
  { texto: "Aviso de privacidad", href: `${TIENDA}/privacidad` },
];
export const CTA = { texto: "Avísame", href: "/?utm_source=sitio&utm_medium=boton" };
