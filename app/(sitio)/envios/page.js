import Pendiente from "../Pendiente";
import { CTA } from "../config";

export const metadata = {
  title: "Envíos y entrega · photopoema",
  description: "Cómo llega tu pieza: lotes lunes y jueves, entrega en persona en zonas cercanas y paquetería al resto de México.",
  alternates: { canonical: "/envios" },
};

// Basado en A-027 (borrador, revisión del abogado el 9-dic). Lo entre corchetes del borrador NO se publica.
export default function Envios() {
  return (
    <>
      <section className="s-sec s-sec-angosta">
        <h1>Cómo llega tu pieza</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Tu pieza se hace con cuidado, en pequeños lotes. Así llega a ti.</p>
      </section>
      <section className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <h2>Dos lotes por semana</h2>
        <p>Armamos los pedidos en dos lotes: lunes y jueves. Los pedidos pagados antes de las 12:00 h (hora de Ciudad de México) de ese día entran al lote; los que llegan después pasan al siguiente. Cada lote tiene cupo limitado. Si el lote está lleno, tu pedido entra al siguiente y te avisamos.</p>
        <p>No prometemos una fecha exacta de entrega. Cuando tu pieza esté lista, te escribimos para acordar contigo el día y una ventana de entrega.</p>

        <h2 style={{ marginTop: 40 }}>Entrega en persona (zonas A y B)</h2>
        <table className="s-tabla">
          <thead><tr><th>Zona</th><th>Dónde</th><th>Costo de entrega</th></tr></thead>
          <tbody>
            <tr><td>A</td><td>Centro de CDMX</td><td>Entrega local incluida en el precio</td></tr>
            <tr><td>B</td><td>Zonas cercanas</td><td>Lo ves antes de pagar</td></tr>
          </tbody>
        </table>
        <Pendiente>Listas de códigos postales de zonas A y B, y costo de la zona B: por aprobar (Vladimir). Hasta entonces no se publican.</Pendiente>
        <p>Escribe tu código postal en el carrito y te decimos qué zona te toca.</p>

        <h2 style={{ marginTop: 40 }}>Envío por paquetería (zona C: el resto de México)</h2>
        <p>Si estás fuera de las zonas A y B, enviamos por paquetería. El costo del envío aparece como una línea aparte antes de que pagues, según tu código postal. Te mandamos el número de seguimiento por correo.</p>

        <h2 style={{ marginTop: 40 }}>Si no podemos localizarte</h2>
        <p>Escríbenos a <a href="mailto:info@photopoema.com">info@photopoema.com</a> y buscamos una solución contigo.</p>
        <Pendiente>Reglas de la entrega en persona (ventana, intentos, código de entrega): en revisión del abogado el 9-dic.</Pendiente>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
