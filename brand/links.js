// brand v1.0.0 · enlaces compartidos. Siempre absolutos entre sitio y tienda.
export const SITIO = "https://photopoema.com";
export const TIENDA = process.env.NEXT_PUBLIC_TIENDA_URL || "https://tienda.photopoema.com";
export const MENU = [
  { texto: "Cómo funciona", href: `${SITIO}/como-funciona` },
  { texto: "Garantía y preguntas", href: `${SITIO}/garantia` },
  { texto: "Envíos y entrega", href: `${SITIO}/envios` },
  { texto: "Contacto", href: `${SITIO}/contacto` },
];
export const MI_PEDIDO = `${TIENDA}/mi-pedido`;
export const PIE_LEGAL = [
  { texto: "Términos y condiciones", href: `${SITIO}/terminos` },
  { texto: "Aviso de privacidad", href: `${SITIO}/privacidad` },
];
