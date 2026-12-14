// Datos del proveedor para el pie de página y las páginas legales (art. 76 Bis LFPC).
// TODO viene de variables de entorno; nada de esto va escrito en el código:
//   NEXT_PUBLIC_PROVEEDOR_NOMBRE      (por defecto "Vladimir Diana")
//   NEXT_PUBLIC_DOMICILIO_CONSTANCIA  (vacío = no se muestra)
//   NEXT_PUBLIC_TELEFONO_ATENCION     (10 dígitos; vacío = no se muestra)
//   NEXT_PUBLIC_HORARIO_ATENCION      (texto libre; vacío = no se muestra)
// Marcadores [TELEFONO_ATENCION], [DOMICILIO_CONSTANCIA]: solo en vistas previas de Vercel, nunca en producción.
export const PROVEEDOR_NOMBRE = process.env.NEXT_PUBLIC_PROVEEDOR_NOMBRE || "Vladimir Diana";
export const DOMICILIO = (process.env.NEXT_PUBLIC_DOMICILIO_CONSTANCIA || "").trim();
export const HORARIO = (process.env.NEXT_PUBLIC_HORARIO_ATENCION || "").trim();
export const CORREO = "info@photopoema.com";

const digitos = (process.env.NEXT_PUBLIC_TELEFONO_ATENCION || "").replace(/\D/g, "");
const nacional = digitos.length === 12 && digitos.startsWith("52") ? digitos.slice(2) : digitos;
export const TELEFONO_OK = nacional.length === 10;
export const TELEFONO = TELEFONO_OK ? `${nacional.slice(0, 2)} ${nacional.slice(2, 6)} ${nacional.slice(6)}` : "";
export const TEL_HREF = TELEFONO_OK ? `tel:+52${nacional}` : "";
export const WA_HREF = TELEFONO_OK ? `https://wa.me/52${nacional}` : "";

// Marcadores visibles solo en vista previa de Vercel (VERCEL_ENV=preview), para ver dónde irá cada dato.
export const ES_VISTA_PREVIA = process.env.VERCEL_ENV === "preview";

// Valores para sustituir {{NOMBRE}}, {{DOMICILIO}}, {{TELEFONO}}, {{HORARIO}} en los textos legales.
export const DATOS_LEGALES = {
  NOMBRE: PROVEEDOR_NOMBRE,
  DOMICILIO,
  TELEFONO,
  HORARIO,
};
