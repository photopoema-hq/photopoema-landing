import Texto from "../Texto";
import { CTA } from "../config";
import { SECCIONES as ENVIOS } from "../envios/texto";
import { SECCIONES as GARANTIA } from "../garantia/texto";

// Mismas frases que Envíos y Garantía: se toman de ahí para que nunca digan algo distinto.
const PRODUCCION = [
  ...ENVIOS.filter((s) => ["Cómo producimos", "Plazo de entrega"].includes(s.t)),
  ...GARANTIA.filter((s) => s.t === "Antes de producción"),
];

export const metadata = {
  title: "Cómo funciona · photopoema",
  description: "Cinco pasos: sube tu foto, elige poema y diseño, personaliza, paga y recibe tu pieza enmarcada.",
  alternates: { canonical: "/como-funciona" },
  openGraph: { title: "Cómo funciona · photopoema", description: "Cinco pasos y ves cómo queda antes de pagar.", url: "/como-funciona", type: "website", images: ["/og.png"] },
};

const PASOS = [
  ["Sube tu foto", "Elige la foto que quieres regalar."],
  ["Elige poema y diseño", "Escoge un poema y el estilo del cuadro."],
  ["Personaliza", "Agrega una dedicatoria si quieres."],
  ["Paga", "Revisas cómo queda antes de pagar."],
  ["Recibe", "Te avisamos cuando tu pedido esté listo y cómo lo recibes."],
];

export default function ComoFunciona() {
  return (
    <>
      <section className="s-sec s-sec-angosta">
        <h1>Cómo funciona</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Cinco pasos, y ves cómo queda antes de pagar.</p>
      </section>
      <section className="s-sec" style={{ paddingTop: 0 }}>
        <h2 className="s-solo-lector">Los cinco pasos</h2>
        <ol className="s-pasos">{PASOS.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}</ol>
        <p style={{ marginTop: 18 }}>La entrega depende de tu código postal: <a href="/envios">mira Envíos y entrega</a>.</p>
      </section>
      <section className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <Texto secciones={PRODUCCION} />
        <p>Las medidas están en pulgadas.</p>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
