import Borrador from "../Borrador";
import { APERTURA } from "../config";
import { VERSION, APROBADO, ACTUALIZACION, SECCIONES } from "./texto";

export const metadata = {
  title: "Términos y condiciones · photopoema",
  description: "Condiciones para crear y comprar tu pieza en photopoema: pedidos, entrega, cambios, reembolsos y uso de tus fotos.",
  alternates: { canonical: "/terminos" },
  robots: { index: false, follow: false },
};

// **negritas** → <strong>. El texto vive en ./texto.js para sustituirlo cuando el abogado lo apruebe.
function Inline({ texto }) {
  return texto.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : <span key={i}>{t}</span>));
}

function Bloque({ b }) {
  if (b.p) return <p><Inline texto={b.p} /></p>;
  if (b.ul) return <ul>{b.ul.map((x, i) => <li key={i}><Inline texto={x} /></li>)}</ul>;
  if (b.ol) return <ol>{b.ol.map((x, i) => <li key={i}><Inline texto={x} /></li>)}</ol>;
  return null;
}

export default function Terminos() {
  // Seguridad: en modo apertura NO se muestra texto sin aprobación del abogado.
  if (APERTURA && !APROBADO) {
    return (
      <section className="s-sec s-sec-angosta">
        <h1>Términos y condiciones</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Estamos terminando de revisar este texto. Mientras tanto, escríbenos a <a href="mailto:info@photopoema.com">info@photopoema.com</a>.</p>
      </section>
    );
  }
  return (
    <section className="s-sec s-sec-angosta s-legal">
      <h1>Términos y condiciones</h1>
      <p className="s-nota-legal">Última actualización: {ACTUALIZACION}</p>
      {!APROBADO && (
        <Borrador etiqueta={`Borrador ${VERSION}: pendiente del abogado`}>
          <p>Los [corchetes] marcan datos por confirmar. Esta página no está publicada.</p>
        </Borrador>
      )}
      {SECCIONES.map((s) => (
        <section key={s.t}>
          <h2>{s.t}</h2>
          {s.b.map((b, i) => <Bloque key={i} b={b} />)}
        </section>
      ))}
      <p style={{ marginTop: 28 }}>Aviso de privacidad: <a href="/privacidad">photopoema.com/privacidad</a>. Dudas: <a href="mailto:info@photopoema.com">info@photopoema.com</a>.</p>
    </section>
  );
}
