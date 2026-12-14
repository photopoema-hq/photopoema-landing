// Datos del proveedor para el pie de página (art. 76 Bis LFPC). Todo viene de variables de entorno:
//   NEXT_PUBLIC_PROVEEDOR_NOMBRE      (por defecto "Vladimir Diana")
//   NEXT_PUBLIC_DOMICILIO_CONSTANCIA  (vacío = no se muestra; Vladimir lo confirma contra su constancia fiscal)
// Sin teléfono ni WhatsApp públicos: el contacto es solo info@photopoema.com.
export const PROVEEDOR_NOMBRE = process.env.NEXT_PUBLIC_PROVEEDOR_NOMBRE || "Vladimir Diana";
export const DOMICILIO = (process.env.NEXT_PUBLIC_DOMICILIO_CONSTANCIA || "").trim();
export const CORREO = "info@photopoema.com";
