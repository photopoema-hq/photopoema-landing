import FormularioContacto from "./FormularioContacto";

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
        <div className="s-carta">
          <h2>Atención personalizada</h2>
          <p>Lunes a viernes de 10:00 a 18:00.</p>
          <p className="s-carta-nota">Puedes hacer tu pedido en la tienda a cualquier hora, todos los días.</p>
        </div>
      </div>
    </section>
  );
}
