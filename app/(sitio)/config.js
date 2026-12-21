// Páginas de la tienda. Menú y pie: solo rutas que existen en esta rama.
export const NAV = [
  { texto: "Cómo funciona", href: "/como-funciona" },
  { texto: "Garantía y preguntas", href: "/garantia" },
  { texto: "Envíos y entrega", href: "/envios" },
  { texto: "Contacto", href: "/contacto" },
];
export const PIE = [
  ...NAV,
  { texto: "Términos y condiciones", href: "/terminos" },
  { texto: "Aviso de privacidad", href: "/privacidad" },
];
export const CTA = { texto: "Avísame", href: "/?utm_source=sitio&utm_medium=boton" };
