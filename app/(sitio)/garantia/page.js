import Faq from "../Faq";
import { CTA } from "../config";

export const metadata = {
  title: "Garantía y preguntas frecuentes · photopoema",
  description: "Qué hacemos si tu pieza llega dañada, cómo cambiar de opinión y respuestas a las dudas más comunes.",
  alternates: { canonical: "/garantia" },
};

// Textos de A-027 (borrador, revisión del abogado el 9-dic): se ven solo en vista previa hasta su visto bueno.
const ITEMS = [
  { p: "¿Qué pasa si mi pieza llega dañada o defectuosa?", r: null, borrador: "Escríbenos a info@photopoema.com dentro de los 5 días hábiles siguientes a recibirla, con una foto de la pieza y del empaque. Si procede, la reponemos sin costo o te reembolsamos." },
  { p: "¿Reponen errores que aprobé en la vista previa?", r: null, borrador: "No reponemos errores que aprobaste en la vista previa (ortografía, nombres, recorte, foto de baja calidad que te advertimos). Esto no limita tus derechos si la pieza llega dañada o distinta de la que aprobaste." },
  { p: "¿Puedo cambiar de opinión?", r: null, borrador: "Conforme a la Ley Federal de Protección al Consumidor (art. 56), tienes cinco días hábiles después de recibir tu pieza para revocar tu compra. Escríbenos a info@photopoema.com dentro de ese plazo." },
  { p: "¿Qué medidas y marcos hay?", r: null },
  { p: "¿Puedo escribir mi propio poema?", r: null },
  { p: "¿Cómo sigo mi pedido?", r: null },
];

export default function Garantia() {
  return (
    <>
      <section className="s-sec s-sec-angosta">
        <h1>Si algo no es como lo esperabas</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Queremos que tu pieza llegue perfecta. Si no, lo resolvemos.</p>
      </section>
      <section id="preguntas" className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <h2>Preguntas frecuentes</h2>
        <Faq items={ITEMS} />
        <p style={{ marginTop: 28 }}>¿Otra duda? Escríbenos a <a href="mailto:info@photopoema.com">info@photopoema.com</a>.</p>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
