import { CTA } from "../config";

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
        <h2>Cómo producimos</h2>
        <p>Producimos en lotes pequeños, con cupo limitado. No tenemos días de corte fijos: te avisamos por correo cuando tu pedido entra a producción. Si el lote está lleno, te avisamos y tu pedido entra al siguiente.</p>
        <p>Cuando aprobamos tu diseño para producción, te confirmamos por correo o WhatsApp una fecha estimada de entrega. Es una estimación, no una promesa.</p>
        <p>Las medidas están en pulgadas.</p>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
