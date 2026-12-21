import Faq from "../Faq";
import Texto from "../Texto";
import { CTA } from "../config";
import { INTRO, SECCIONES, TITULO, VERSION } from "./texto";

export const metadata = {
  title: "Garantía y preguntas frecuentes · photopoema",
  description: "Qué hacemos si tu pieza llega dañada, cómo cambiar de opinión y respuestas a las dudas más comunes.",
  alternates: { canonical: "/garantia" },
  openGraph: { title: "Garantía y preguntas frecuentes · photopoema", description: "Si algo no es como lo esperabas, lo resolvemos.", url: "/garantia", type: "website", images: ["/og.png"] },
};

const ITEMS = [
  { p: "¿Qué medidas y marcos hay?", r: "Marcos en blanco, negro o madera natural, con vidrio. Las medidas disponibles, en pulgadas, las ves al crear tu pieza." },
  { p: "¿Puedo escribir mi propio poema?", r: "Sí. Puedes elegir uno de nuestros poemas o escribir tu propio texto. Si es tuyo, de dominio público o tienes autorización, lo imprimimos." },
];

export default function Garantia() {
  return (
    <>
      <section className="s-sec s-sec-angosta s-legal">
        <h1>{TITULO}</h1>
        <p className="s-nota-legal">{VERSION}</p>
        <p className="s-lead">{INTRO}</p>
        <Texto secciones={SECCIONES} />
      </section>
      <section id="preguntas" className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <h2>Preguntas frecuentes</h2>
        <Faq items={ITEMS} />
        <p style={{ marginTop: 28 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
