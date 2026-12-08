import Pieza from "../Pieza";
import Faq from "../Faq";
import { CTA } from "../config";

export const metadata = {
  title: "photopoema · tu foto y un poema, enmarcados",
  description: "Sube tu foto, elige un poema y mira cómo queda antes de pagar. Lo imprimimos, lo enmarcamos y te lo entregamos.",
  alternates: { canonical: "/inicio" },
  openGraph: { title: "photopoema · tu foto y un poema, enmarcados", description: "Sube tu foto, elige un poema y mira cómo queda antes de pagar.", url: "/inicio", type: "website", images: ["/og.png"] },
};

// Textos: handoff A-008 v2.7.1 (2.0), apoyo de 4.0 para las descripciones cortas y los textos de tarjetas ya aprobados en el configurador.
const PASOS = [
  ["Sube tu foto", "Elige la foto que quieres regalar."],
  ["Elige poema y diseño", "Escoge un poema y el estilo del cuadro."],
  ["Personaliza", "Agrega una dedicatoria si quieres."],
  ["Paga", "Revisas cómo queda antes de pagar."],
  ["Recibe", "Te avisamos cuando tu pedido esté listo y cómo lo recibes."],
];

export const FAQ_INICIO = [
  { p: "¿Qué medidas hay?", r: "Marcos en blanco, negro o madera clara, con vidrio antirreflejante. Las medidas disponibles, en pulgadas, las ves al crear tu pieza." },
  { p: "¿Qué foto necesito?", r: "Una foto nítida, lo más grande posible; la de tu teléfono suele servir. Si la calidad es baja para la medida que elegiste, te avisamos antes de pagar." },
  { p: "¿Puedo escribir mi propio poema?", r: "Sí. Puedes elegir uno de nuestros poemas o escribir tu propio texto. Si es tuyo, de dominio público o tienes autorización, lo imprimimos." },
  { p: "¿Cuánto tarda?", r: "Armamos los pedidos en dos lotes por semana, lunes y jueves, con corte a las 12:00 h. No prometemos una fecha exacta: cuando tu pieza está lista, acordamos contigo la entrega." },
  { p: "¿Cómo sigo mi pedido?", r: "Con el correo de tu compra y un código de 6 dígitos entras a Mi pedido y ves en qué paso va." },
];

export default function Inicio() {
  return (
    <>
      <section className="s-sec s-hero" aria-labelledby="h-hero">
        <div>
          <h1 id="h-hero">Tu foto y un poema, en un cuadro enmarcado</h1>
          <p className="s-lead" style={{ marginTop: 18 }}>Sube tu foto, elige un poema y mira cómo queda antes de pagar. Lo imprimimos, lo enmarcamos y te lo entregamos.</p>
          <div className="s-hero-botones">
            <a href={CTA.href} className="s-btn">{CTA.texto}</a>
            <a href="#como-funciona" className="s-btn s-btn-fantasma">Cómo funciona</a>
          </div>
          <p className="s-hero-linea">Marco blanco, negro o madera clara · Vidrio antirreflejante · Medidas en pulgadas</p>
        </div>
        <div className="s-hero-foto"><Pieza variante="madera" /></div>
      </section>

      <section id="ejemplos" className="s-sec" aria-labelledby="h-ejemplos">
        <h2 id="h-ejemplos">Así se ve una pieza</h2>
        <div className="s-piezas">
          <Pieza variante="madera" /><Pieza variante="negro" /><Pieza variante="blanco" />
        </div>
        <p className="s-nota">Ejemplos con una foto de muestra. La tuya reemplaza la foto y eliges el poema.</p>
      </section>

      <section id="como-funciona" className="s-sec" aria-labelledby="h-como">
        <h2 id="h-como">Cómo funciona</h2>
        <ol className="s-pasos">
          {PASOS.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
        </ol>
        <p style={{ marginTop: 28 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>

      <section className="s-sec" aria-labelledby="h-confianza">
        <h2 id="h-confianza" className="s-solo-lector">Por qué confiar en photopoema</h2>
        <div className="s-confianza">
          <div className="s-bloque"><h3>Lo que ves es lo que se imprime</h3><p>Antes de pagar ves tu pieza con tu foto y tu poema, y apruebas cómo queda.</p></div>
          <div className="s-bloque" id="garantia-bloque"><h3>Si llega dañada</h3><p>Si algo llega dañado o distinto de lo que aprobaste, lo resolvemos.</p><a href="/garantia">Conoce la garantía</a></div>
          <div className="s-bloque"><h3>Entrega según tu código postal</h3><p>La forma y el costo de la entrega dependen de tu código postal, y los ves antes de pagar.</p><a href="/envios">Envíos y entrega</a></div>
        </div>
      </section>

      <section id="preguntas" className="s-sec s-sec-angosta" aria-labelledby="h-preguntas">
        <h2 id="h-preguntas">Preguntas frecuentes</h2>
        <Faq items={FAQ_INICIO} />
      </section>

      <section className="s-sec" aria-labelledby="h-cta">
        <div className="s-cta">
          <h2 id="h-cta">Empieza con tu foto</h2>
          <p>Mira cómo queda antes de pagar.</p>
          <a href={CTA.href} className="s-btn s-btn-acento">{CTA.texto}</a>
        </div>
      </section>
    </>
  );
}
