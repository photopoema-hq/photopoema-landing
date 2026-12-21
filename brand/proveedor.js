// Datos del proveedor (art. 76 Bis LFPC). Todo viene de variables de entorno; aquí no se escribe ningún dato:
//   NEXT_PUBLIC_PROVEEDOR_NOMBRE      nombre completo (solo en /terminos y /privacidad)
//   NEXT_PUBLIC_DOMICILIO_CONSTANCIA  domicilio (solo en /terminos y /privacidad)
//   NEXT_PUBLIC_TELEFONO_ATENCION     10 dígitos (/terminos, /privacidad, /envios y /contacto)
//   NEXT_PUBLIC_HORARIO_ATENCION      texto libre (/terminos, /privacidad, /envios y /contacto)
// Un dato vacío no se muestra. Si falta cualquiera de los cuatro, /terminos y /privacidad no publican su texto.
export const CORREO = "info@photopoema.com";

const limpio = (v) => (v || "").trim().replace(/\.+$/, "");
const nombre = limpio(process.env.NEXT_PUBLIC_PROVEEDOR_NOMBRE);
const REGIMEN = "persona física con actividad empresarial";
const DOMICILIO = limpio(process.env.NEXT_PUBLIC_DOMICILIO_CONSTANCIA);
export const HORARIO = limpio(process.env.NEXT_PUBLIC_HORARIO_ATENCION);

const digitos = (process.env.NEXT_PUBLIC_TELEFONO_ATENCION || "").replace(/\D/g, "");
const nacional = digitos.length === 12 && digitos.startsWith("52") ? digitos.slice(2) : digitos;
const telefonoOk = nacional.length === 10;
export const TELEFONO = telefonoOk ? `${nacional.slice(0, 2)} ${nacional.slice(2, 6)} ${nacional.slice(6)}` : "";
export const TEL_HREF = telefonoOk ? `tel:+52${nacional}` : "";
export const WA_HREF = telefonoOk ? `https://wa.me/52${nacional}` : "";

// Valores que sustituyen a {{RESPONSABLE}}, {{DOMICILIO_CONSTANCIA}}, {{TELEFONO_ATENCION}} y {{HORARIO_ATENCION}}.
export const DATOS_LEGALES = {
  RESPONSABLE: nombre && !nombre.toLowerCase().includes("persona física") ? `${nombre}, ${REGIMEN}` : nombre,
  DOMICILIO_CONSTANCIA: DOMICILIO,
  TELEFONO_ATENCION: TELEFONO,
  HORARIO_ATENCION: HORARIO,
};
export const DATOS_COMPLETOS = Object.values(DATOS_LEGALES).every(Boolean);
