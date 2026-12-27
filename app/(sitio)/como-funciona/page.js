import { CTA } from "../config";
import { TIENDA } from "../../../lib/tienda";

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
        <figure className="s-vidrio">
          <picture>
            <source media="(max-width: 700px)" srcSet="/vidrio/vidrio-antes-despues-movil.webp" width="1080" height="1649" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/vidrio/vidrio-antes-despues-escritorio.webp" width="1920" height="1080" loading="lazy" alt="Vidrio antirreflejante" />
          </picture>
          <figcaption>Vidrio antirreflejante</figcaption>
        </figure>
      </section>
      <section className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <p>Las zonas y el costo de entrega están en <a href={`${TIENDA}/envios`}>Envíos y entrega</a>; los cambios y reembolsos, en <a href={`${TIENDA}/garantia`}>Garantía</a>.</p>
        <p>Las medidas están en pulgadas.</p>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
