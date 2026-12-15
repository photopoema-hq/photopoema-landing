import Pluma from "../Pluma";
import { PROVEEDOR_NOMBRE, DOMICILIO, CORREO, TELEFONO, TEL_HREF, WA_HREF, HORARIO, ES_VISTA_PREVIA } from "../../brand/proveedor";
import "./servicio.css";

const TITULO = "photopoema · un cuadro con tu foto y un poema";
const DESC = "photopoema hace cuadros enmarcados con tu foto y un poema, impresos y entregados en persona en la Ciudad de México.";

export const metadata = {
  title: TITULO,
  description: DESC,
  alternates: { canonical: "/servicio" },
  robots: { index: true, follow: true },
  openGraph: { title: TITULO, description: DESC, url: "/servicio", type: "website" },
  twitter: { card: "summary", title: TITULO, description: DESC },
};

const PASOS = [
  ["Elige tu foto y tu poema", "Escoges una foto tuya y un poema de nuestra biblioteca, o escribes el tuyo."],
  ["Mira cómo queda antes de pagar", "Ves tu pieza completa, con marco y poema, y la apruebas antes de pagar."],
  ["Lo hacemos y te lo entregamos", "Imprimimos tu foto, la enmarcamos con vidrio y te la entregamos en persona en la Ciudad de México."],
];

export default function Servicio() {
  return (
    <main className="sv">
      <a href="/" className="sv-marca" aria-label="photopoema, ir al inicio">
        <Pluma />
        <span className="wordmark">photopoema</span>
      </a>

      <h1>un cuadro con tu foto y un poema.</h1>
      <span className="filete" aria-hidden="true" />
      <p className="sv-lead">photopoema hace regalos con significado: una foto tuya y un poema, impresos y enmarcados en un mismo cuadro, listos para colgar.</p>

      <h2>Qué vendemos</h2>
      <p>Una pieza photopoema es un cuadro enmarcado que combina una foto que tú eliges con un poema. Cada pieza se hace por pedido:</p>
      <ul>
        <li>Foto impresa en papel fotográfico.</li>
        <li>Poema de nuestra biblioteca, o un texto tuyo, y dedicatoria opcional.</li>
        <li>Marco blanco, negro o de madera natural, con vidrio.</li>
        <li>Medidas en pulgadas: 8 × 10 y 11 × 14.</li>
        <li>Entrega en persona en la Ciudad de México.</li>
      </ul>

      <h2>Cómo funciona</h2>
      <ol className="sv-pasos">
        {PASOS.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
      </ol>

      <h2>Estamos abriendo pedidos</h2>
      <p>Estamos preparando la apertura de los primeros pedidos. Si quieres ser de las primeras personas en enterarte, <a href="/">deja tus datos en la lista de espera</a>.</p>

      <h2>Contacto</h2>
      <div className="sv-contacto">
        <p>Escríbenos a <a href={`mailto:${CORREO}`}>{CORREO}</a></p>
        {TELEFONO ? (
          <p>
            También por teléfono y WhatsApp: <a href={TEL_HREF}>{TELEFONO}</a> · <a href={WA_HREF}>Escribir por WhatsApp</a>
            {HORARIO ? <><br />Atención personalizada: {HORARIO}.</> : null}
          </p>
        ) : ES_VISTA_PREVIA ? (<p>[TELEFONO_ATENCION]</p>) : null}
      </div>

      <footer className="sv-pie">
        <p>
          photopoema · {PROVEEDOR_NOMBRE}, persona física con actividad empresarial · <a href={`mailto:${CORREO}`}>{CORREO}</a>
          {TELEFONO ? <> · <a href={TEL_HREF}>{TELEFONO}</a> (llamadas y WhatsApp)</> : null}
          {DOMICILIO ? <> · {DOMICILIO}</> : ES_VISTA_PREVIA ? <> · [DOMICILIO_CONSTANCIA]</> : null}
        </p>
        <p><a href="/privacidad">Aviso de privacidad</a></p>
      </footer>
    </main>
  );
}
