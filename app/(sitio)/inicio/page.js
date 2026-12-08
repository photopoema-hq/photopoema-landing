import Pieza from "../Pieza";
import Faq from "../Faq";
import Pendiente from "../Pendiente";
import { CTA } from "../config";

export const metadata = {
  title: "photopoema · tu foto y un poema, enmarcados",
  description: "Sube tu foto, elige un poema y mira cómo queda antes de pagar. Lo imprimimos, lo enmarcamos y te lo entregamos.",
  alternates: { canonical: "/inicio" },
};

const PASOS = [
  ["Sube tu foto"], ["Elige poema y diseño"], ["Personaliza"], ["Paga"], ["Recibe"],
];

export const FAQ_INICIO = [
  { p: "¿Qué medidas hay?", r: null },
  { p: "¿Qué foto necesito?", r: null },
  { p: "¿Puedo escribir mi propio poema?", r: null },
  { p: "¿Cuánto tarda?", r: null, borrador: "Armamos los pedidos en dos lotes por semana, lunes y jueves, con corte a las 12:00 h. No prometemos una fecha exacta: cuando tu pieza está lista, acordamos contigo la entrega." },
  { p: "¿Cómo sigo mi pedido?", r: null },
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
            <a href="/como-funciona" className="s-btn s-btn-fantasma">Cómo funciona</a>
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
          {PASOS.map(([t]) => (<li key={t}><h3>{t}</h3></li>))}
        </ol>
        <Pendiente>Descripciones cortas de cada paso: texto de 2.0 (Inicio.dc.html).</Pendiente>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>

      <section className="s-sec" aria-labelledby="h-confianza">
        <h2 id="h-confianza" className="sr-only" style={{ position: "absolute", left: -999 }}>Por qué confiar</h2>
        <div className="s-confianza">
          <div className="s-bloque"><h3>Lo que ves es lo que se imprime</h3><Pendiente>Texto de 2.0.</Pendiente></div>
          <div className="s-bloque" id="garantia-bloque"><h3>Si llega dañada</h3><p><a href="/garantia">Conoce la garantía</a></p></div>
          <div className="s-bloque"><h3>Entrega según tu código postal</h3><p><a href="/envios">Envíos y entrega</a></p></div>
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
