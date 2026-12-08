import Faq from "../Faq";
import Borrador from "../Borrador";
import { CTA } from "../config";

export const metadata = {
  title: "Garantía y preguntas frecuentes · photopoema",
  description: "Qué hacemos si tu pieza llega dañada, cómo cambiar de opinión y respuestas a las dudas más comunes.",
  alternates: { canonical: "/garantia" },
  openGraph: { title: "Garantía y preguntas frecuentes · photopoema", description: "Si algo no es como lo esperabas, lo resolvemos.", url: "/garantia", type: "website", images: ["/og.png"] },
};

// Texto: A-027 (5.0), borrador con revisión del abogado el 9-dic. Lo legal se ve solo en vista previa hasta su visto bueno.
const ITEMS = [
  { p: "¿Qué pasa si mi pieza llega dañada o defectuosa?", r: null, borrador: "Escríbenos a info@photopoema.com dentro de los 5 días hábiles siguientes a recibirla, con una foto de la pieza y del empaque. Si procede, la reponemos sin costo o, si no es posible, te reembolsamos. Guarda el empaque hasta que lo resolvamos." },
  { p: "¿Reponen errores que aprobé en la vista previa?", r: null, borrador: "No reponemos errores que aprobaste en la vista previa (ortografía, nombres, recorte, foto de baja calidad que te advertimos). Esto no limita tus derechos si la pieza llega dañada o distinta de la que aprobaste." },
  { p: "¿Puedo cambiar de opinión?", r: null, borrador: "Conforme a la Ley Federal de Protección al Consumidor (art. 56), tienes cinco días hábiles después de recibir tu pieza para revocar tu compra sin responsabilidad, y te reembolsamos lo que pagaste. Escríbenos a info@photopoema.com dentro de ese plazo." },
  { p: "¿Qué medidas y marcos hay?", r: "Marcos en blanco, negro o madera clara, con vidrio antirreflejante. Las medidas disponibles, en pulgadas, las ves al crear tu pieza." },
  { p: "¿Puedo escribir mi propio poema?", r: "Sí. Puedes elegir uno de nuestros poemas o escribir tu propio texto. Si es tuyo, de dominio público o tienes autorización, lo imprimimos." },
  { p: "¿Cómo sigo mi pedido?", r: "Con el correo de tu compra y un código de 6 dígitos entras a Mi pedido y ves en qué paso va." },
];

export default function Garantia() {
  return (
    <>
      <section className="s-sec s-sec-angosta">
        <h1>Si algo no es como lo esperabas</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Queremos que tu pieza llegue perfecta. Si no, lo resolvemos.</p>
      </section>
      <section className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <Borrador>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>Antes de imprimir</h2>
          <p>Puedes cancelar o cambiar tu pedido hasta que entre al lote de producción y te reembolsamos el 100 %. Te avisamos por correo cuando tu pedido empieza a producirse.</p>
          <h2 style={{ fontSize: 22, margin: "18px 0 10px" }}>Cómo te reembolsamos</h2>
          <p>Hacemos el reembolso por el mismo medio de pago, de forma manual desde nuestro procesador de pagos. Tu banco puede tardar unos días más en reflejarlo.</p>
          <h2 style={{ fontSize: 22, margin: "18px 0 10px" }}>En resumen</h2>
          <table className="s-tabla">
            <thead><tr><th>Situación</th><th>Qué hacemos</th><th>Plazo para avisarnos</th></tr></thead>
            <tbody>
              <tr><td>Quieres cancelar antes de producción</td><td>Reembolso del 100 %</td><td>Antes del corte del lote</td></tr>
              <tr><td>Llega dañada o distinta de la aprobada</td><td>Reposición sin costo o reembolso</td><td>5 días hábiles desde la entrega</td></tr>
              <tr><td>Cambias de opinión</td><td>Reembolso (art. 56 LFPC)</td><td>5 días hábiles desde la entrega</td></tr>
            </tbody>
          </table>
        </Borrador>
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
