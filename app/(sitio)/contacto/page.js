import FormularioContacto from "./FormularioContacto";
import { APERTURA } from "../config";
import { MI_PEDIDO } from "../../../brand/links";

export const metadata = {
  title: "Contacto · photopoema",
  description: "Escríbenos y con gusto te ayudamos.",
  alternates: { canonical: "/contacto" },
  openGraph: { title: "Contacto · photopoema", description: "Escríbenos y con gusto te ayudamos.", url: "/contacto", type: "website", images: ["/og.png"] },
};

export default function Contacto() {
  return (
    <section className="s-sec s-sec-angosta">
      <h1>Contacto</h1>
      <p className="s-lead" style={{ marginTop: 18 }}>Escríbenos y con gusto te ayudamos.</p>
      <FormularioContacto />
      <div className="s-cartas">
        <div className="s-carta"><h2>Correo</h2><p><a href="mailto:info@photopoema.com">info@photopoema.com</a></p></div>
        <div className="s-carta"><h2>WhatsApp</h2><p>Por definir</p></div>
        <div className="s-carta"><h2>¿Ya hiciste un pedido?</h2><p>{APERTURA ? <a href={MI_PEDIDO}>Ir a Mi pedido</a> : "Mi pedido estará disponible al abrir."}</p></div>
      </div>
    </section>
  );
}
