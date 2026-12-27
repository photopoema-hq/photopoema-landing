import { DATOS_LEGALES } from "../../brand/proveedor";
import { TIENDA } from "../../lib/tienda";

// Pinta los textos de cada texto.js. Bloques: { p } | { h3 } | { ul } | { ol } | { letras } | { tabla: { cab, filas } }.
// Se interpretan **negritas** y se enlazan el correo y las páginas citadas.
// {{VARIABLE}} se sustituye con las variables de entorno; si está vacía, se omite el teléfono o la frase completa:
// nunca quedan llaves ni marcadores a la vista.
export function rellena(texto) {
  const base = DATOS_LEGALES.TELEFONO_ATENCION
    ? texto
    : texto.replace(/ y \{\{TELEFONO_ATENCION\}\}( \(llamadas\))?/g, "");
  if (!base.includes("{{")) return base;
  return base
    .split(/(?<=\.)\s+/)
    .filter((frase) => [...frase.matchAll(/\{\{(\w+)\}\}/g)].every((m) => DATOS_LEGALES[m[1]]))
    .join(" ")
    .replace(/\{\{(\w+)\}\}/g, (_, k) => DATOS_LEGALES[k]);
}

const ENLACES = {
  "info@photopoema.com": "mailto:info@photopoema.com",
  "photopoema.com/privacidad": `${TIENDA}/privacidad`,
  "página de Garantía": `${TIENDA}/garantia`,
};
const RE_ENLACES = /(info@photopoema\.com|photopoema\.com\/privacidad|página de Garantía)/;

function Enlazado({ texto }) {
  return texto.split(RE_ENLACES).map((t, i) => (ENLACES[t] ? <a key={i} href={ENLACES[t]}>{t}</a> : t));
}

function Inline({ texto }) {
  // espacio duro para que "100 %" no se parta en dos renglones
  return rellena(texto).replace(/ %/g, "\u00a0%").split("**").map((t, i) => (i % 2 ? <strong key={i}><Enlazado texto={t} /></strong> : <Enlazado key={i} texto={t} />));
}

function Bloque({ b }) {
  if (b.p) return <p><Inline texto={b.p} /></p>;
  if (b.h3) return <h3>{b.h3}</h3>;
  if (b.ul) return <ul>{b.ul.map((x) => <li key={x}><Inline texto={x} /></li>)}</ul>;
  if (b.ol) return <ol>{b.ol.map((x) => <li key={x}><Inline texto={x} /></li>)}</ol>;
  if (b.letras) return <ol type="a">{b.letras.map((x) => <li key={x}><Inline texto={x} /></li>)}</ol>;
  if (b.tabla) {
    const { cab, filas } = b.tabla;
    return (
      <table className="s-tabla">
        <thead><tr>{cab.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{filas.map((f) => <tr key={f[0]}>{f.map((c, i) => <td key={cab[i]} data-t={cab[i]}><Inline texto={c} /></td>)}</tr>)}</tbody>
      </table>
    );
  }
  return null;
}

export default function Texto({ intro = [], secciones }) {
  return (
    <>
      {intro.map((b, i) => <Bloque key={i} b={b} />)}
      {secciones.map((s) => (
        <section key={s.t}>
          <h2>{s.t}</h2>
          {s.b.map((b, i) => <Bloque key={i} b={b} />)}
        </section>
      ))}
    </>
  );
}
