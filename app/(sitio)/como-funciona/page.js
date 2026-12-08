import Pendiente from "../Pendiente";
import { CTA } from "../config";

export const metadata = {
  title: "Cómo funciona · photopoema",
  description: "Cinco pasos: sube tu foto, elige poema y diseño, personaliza, paga y recibe tu pieza enmarcada.",
  alternates: { canonical: "/como-funciona" },
};

const PASOS = ["Sube tu foto", "Elige poema y diseño", "Personaliza", "Paga", "Recibe"];

export default function ComoFunciona() {
  return (
    <>
      <section className="s-sec s-sec-angosta">
        <h1>Cómo funciona</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Cinco pasos, y ves cómo queda antes de pagar.</p>
      </section>
      <section className="s-sec" style={{ paddingTop: 0 }}>
        <ol className="s-pasos">{PASOS.map((t) => (<li key={t}><h3>{t}</h3></li>))}</ol>
        <Pendiente>Descripción de cada paso: texto de 2.0 (Info.dc.html).</Pendiente>
      </section>
      <section className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <h2>Dos lotes por semana</h2>
        <p>Armamos los pedidos en lotes: lunes y jueves. Los pedidos pagados antes de las 12:00 h (hora de Ciudad de México) de ese día entran al lote. No prometemos una fecha exacta de entrega.</p>
        <p>Las medidas están en pulgadas.</p>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
