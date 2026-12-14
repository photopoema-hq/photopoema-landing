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
  ["Sube tu foto", "Elige una foto tuya. Te avisamos si la calidad alcanza para imprimirla."],
  ["Elige poema y diseño", "Escoge un poema y la plantilla que más te guste."],
  ["Personaliza", "Marco y dedicatoria opcional. Ves cómo queda al instante."],
  ["Paga", "Ves el total desglosado antes de pagar."],
  ["Recibe", "Te lo entregamos listo para colgar."],
];

export const FAQ_INICIO = [
  { p: "¿Qué medidas hay?", r: "Trabajamos en pulgadas: 8 × 10 in (20.3 × 25.4 cm) y 11 × 14 in (27.9 × 35.6 cm). Otras medidas llegan después." },
  { p: "¿Qué foto necesito?", r: "Una foto original, sin filtros ni recortes. Te avisamos antes de pagar si la calidad no alcanza para imprimirla." },
  { p: "¿Puedo escribir mi propio poema?", r: "Sí. Puedes elegir uno de nuestra biblioteca o escribir tu texto. Si es tuyo o de otra persona, confirmas que tienes derecho a imprimirlo." },
  { p: "¿Cuánto tarda?", r: "Producimos por lotes: lunes y jueves a las 12:00. Si pagas antes del corte, tu pedido entra a ese lote. Te avisamos por correo en cada paso. Cada lote lleva una fecha estimada, no una fecha exacta; si cambia, te avisamos. En diciembre puede tardar algunos días más." },
  { p: "¿Cómo sigo mi pedido?", r: "Entra a «Mi pedido» con tu correo. Te enviamos un código de 6 dígitos, sin contraseña." },
];

const EJEMPLOS = [
  ["madera", "Madera natural · Clásico", "Cálido y sereno, para regalar con calma."],
  ["negro", "Negro · Inmersivo", "La foto protagonista, con un poema que la acompaña."],
  ["blanco", "Blanco · Con dedicatoria", "Tu mensaje, escrito junto al poema."],
];

const Icono = ({ d, extra }) => (
  <span className="s-icono" aria-hidden="true">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2E0466" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d}{extra}</svg>
  </span>
);

export default function Inicio() {
  return (
    <>
      <section className="s-hero-sangre" aria-label="Presentación">
        <div className="s-hero-texto">
          <h1>Regala lo que sientes</h1>
          <p className="s-hero-lead">Tu foto y un poema, en un cuadro enmarcado. Míralo antes de pagar.</p>
          <div className="s-hero-botones">
            <a href={CTA.href} className="s-btn s-btn-grande">{CTA.texto}</a>
            <a href="#como-funciona" className="s-btn s-btn-fantasma s-btn-grande">Cómo funciona</a>
          </div>
          <p className="s-hero-linea">Marco blanco, negro o madera natural · Con vidrio · Medidas en pulgadas</p>
        </div>
        <div className="s-hero-sala" role="img" aria-label="Sala con una pieza de photopoema colgada en la pared (imagen de ejemplo)">
          <div className="s-hero-pieza"><Pieza variante="madera" /></div>
          <span className="s-hero-ej">Foto de ejemplo</span>
        </div>
      </section>

      <section className="s-franja" aria-label="Garantías y entrega">
        <div className="s-franja-in">
          <div className="s-franja-it">
            <Icono d={<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>} />
            <div><h2>Lo que ves es lo que se imprime</h2><p>Revisas tu pieza y la apruebas antes de pagar.</p></div>
          </div>
          <div className="s-franja-it">
            <Icono d={<><path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>} />
            <div><h2>Si llega dañada</h2><p>Si tu pieza llega dañada, escríbenos. <a href="/garantia">Ver garantía</a></p></div>
          </div>
          <div className="s-franja-it">
            <Icono d={<><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>} />
            <div><h2>Entrega según tu código postal</h2><p>La llevamos nosotros en CDMX y zona cercana; al interior, por paquetería. <a href="/envios">Ver envíos y entrega</a></p></div>
          </div>
        </div>
      </section>

      <section id="ejemplos" className="s-sec" aria-labelledby="h-ejemplos">
        <h2 id="h-ejemplos">Así se ve una pieza</h2>
        <p>Cada pieza combina tu foto con un poema. Estas son algunas formas de verla. Ejemplos con una foto de muestra: la tuya reemplaza la foto y tú eliges el poema.</p>
        <div className="s-piezas">
          {EJEMPLOS.map(([v, t, d]) => (<Pieza key={v} variante={v} titulo={t} detalle={d} />))}
        </div>
      </section>

      <section id="como-funciona" className="s-sec" aria-labelledby="h-como">
        <h2 id="h-como">Cómo funciona</h2>
        <ol className="s-pasos">
          {PASOS.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
        </ol>
        <p style={{ marginTop: 28 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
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
