import Texto from "../Texto";
import { CTA } from "../config";
import { INTRO, SECCIONES, TITULO, VERSION } from "./texto";

export const metadata = {
  title: "Envíos y entrega · photopoema",
  description: "Cómo llega tu pieza: entrega en persona en la Ciudad de México y Nezahualcóyotl.",
  alternates: { canonical: "/envios" },
  openGraph: { title: "Envíos y entrega · photopoema", description: "Entrega en persona en la Ciudad de México y Nezahualcóyotl.", url: "/envios", type: "website", images: ["/og.png"] },
};

export default function Envios() {
  return (
    <section className="s-sec s-sec-angosta s-legal">
      <h1>{TITULO}</h1>
      <p className="s-nota-legal">{VERSION}</p>
      <p className="s-lead" style={{ marginTop: 18 }}>{INTRO}</p>
      <Texto secciones={SECCIONES} />
      <p style={{ marginTop: 28 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
    </section>
  );
}
