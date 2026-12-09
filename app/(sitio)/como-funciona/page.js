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
        <p style={{ marginTop: 18 }}>La forma de recibir tu pieza depende de tu código postal: <a href="/envios">mira Envíos y entrega</a>.</p>
      </section>
      <section className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <h2>Dos lotes por semana</h2>
        <p>Armamos los pedidos en lotes: lunes y jueves. Los pedidos pagados antes de las 12:00 h (hora de Ciudad de México) de ese día entran al lote. Cada lote lleva una fecha estimada, no una fecha exacta. te la confirmamos por correo cuando tu pedido entra al lote y te avisamos si cambia. En diciembre, por la temporada, el enmarcado puede tardar algunos días más.</p>
        <p>Las medidas están en pulgadas.</p>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
