import FormularioContacto from "./FormularioContacto";
import { TELEFONO, TEL_HREF, HORARIO } from "../../../brand/proveedor";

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
        {/* Sin teléfono se oculta solo el teléfono; el horario y la frase de pedidos se quedan. */}
        <div className="s-carta">
          <h2>{TELEFONO ? "Teléfono" : "Atención"}</h2>
          {TELEFONO ? <p><a href={TEL_HREF}>Llamar al {TELEFONO}</a></p> : null}
          {HORARIO ? <p className="s-carta-nota">Atención personalizada: {HORARIO}.</p> : null}
          <p className="s-carta-nota">Puedes hacer tu pedido en el sitio a cualquier hora, todos los días.</p>
        </div>
      </div>
    </section>
  );
}
