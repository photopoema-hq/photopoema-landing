import Borrador from "../Borrador";
import { CTA, ZONE_B_COSTO } from "../config";

export const metadata = {
  title: "Envíos y entrega · photopoema",
  description: "Cómo llega tu pieza: lotes lunes y jueves, entrega a domicilio en zonas cercanas y paquetería al resto de México.",
  alternates: { canonical: "/envios" },
  openGraph: { title: "Envíos y entrega · photopoema", description: "Lotes lunes y jueves, entrega a domicilio y paquetería.", url: "/envios", type: "website", images: ["/og.png"] },
};

// Texto de 3.0 (A-012_Envios_y_Entrega_Texto_Sitio, 8-dic). Sin "gratis", sin fecha prometida.
// Lo marcado "pendiente de abogado" y el costo de zona B sin aprobar solo se ven en vista previa.
export default function Envios() {
  return (
    <>
      <section className="s-sec s-sec-angosta">
        <h1>Envíos y entrega</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Cada cuadro se imprime, se enmarca y se empaca a mano en photopoema. Por eso trabajamos por lotes y te avisamos por mensaje en cada paso.</p>
      </section>
      <section className="s-sec s-sec-angosta" style={{ paddingTop: 0 }}>
        <h2>Lotes de producción</h2>
        <p>Preparamos lotes los lunes y los jueves. Los pedidos pagados antes de las 12:00 horas de cada lote entran a ese lote. Los pedidos posteriores entran al siguiente. Te confirmamos por mensaje cuando tu cuadro sale a entrega, con una fecha estimada por lote, no una fecha exacta. En diciembre, por la temporada, el enmarcado puede tardar algunos días más.</p>

        <h2 style={{ marginTop: 40 }}>Zona A: entrega a domicilio incluida en el precio</h2>
        <p>Cuauhtémoc, Venustiano Carranza, Iztacalco, Benito Juárez y colonias seleccionadas de Miguel Hidalgo. El costo de entrega ya está incluido en el precio de tu cuadro. Escribe tu código postal en el carrito y lo confirmamos.</p>

        <h2 style={{ marginTop: 40 }}>Zona B: envío con costo fijo</h2>
        <p>Azcapotzalco, Coyoacán, el resto de Miguel Hidalgo y Nezahualcóyotl. {ZONE_B_COSTO ? `El envío tiene un costo de ${ZONE_B_COSTO} pesos y se muestra en el carrito antes de pagar.` : "El costo del envío se muestra en el carrito antes de pagar."}</p>
        <Borrador etiqueta="Pendiente de Vladimir"><p>Costo de la zona B (propuesta: 90 pesos) y listas de códigos postales de A y B por aprobar. Se activa con NEXT_PUBLIC_ZONE_B_COSTO.</p></Borrador>

        <h2 style={{ marginTop: 40 }}>Zona C: paquetería</h2>
        <p>Para el resto de la Ciudad de México, el Estado de México y el interior del país enviamos por paquetería. El costo se te muestra antes de pagar, con tu código postal. Empacamos con protecciones reforzadas para cuadros con vidrio.</p>

        <Borrador>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>Entrega personal (zonas A y B)</h2>
          <p>Te avisamos por mensaje el día y un rango de horas de entrega. Entregamos en la puerta o en el lobby, no entramos a domicilios. Si nadie recibe, esperamos unos minutos y lo intentamos una segunda vez; si no es posible, coordinamos otra opción contigo. Si otra persona recibe por ti, necesitamos tu autorización por escrito. Para confirmar la entrega puedes recibir un código de 4 dígitos.</p>
        </Borrador>

        <h2 style={{ marginTop: 40 }}>Revisa tu cuadro</h2>
        <p>Revisa el cuadro al recibirlo. Si llega dañado, escríbenos a <a href="mailto:info@photopoema.com">info@photopoema.com</a> con fotos de la pieza y del empaque. Los plazos están en <a href="/garantia">Garantía</a>.</p>
        <p style={{ marginTop: 18 }}><a href={CTA.href} className="s-btn">{CTA.texto}</a></p>
      </section>
    </>
  );
}
