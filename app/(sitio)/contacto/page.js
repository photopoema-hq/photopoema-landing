import Pendiente from "../Pendiente";

export const metadata = {
  title: "Contacto · photopoema",
  description: "Escríbenos a info@photopoema.com.",
  alternates: { canonical: "/contacto" },
};

export default function Contacto() {
  return (
    <section className="s-sec s-sec-angosta">
      <h1>Contacto</h1>
      <p className="s-lead" style={{ marginTop: 18 }}>Escríbenos y te respondemos en un día hábil.</p>
      <p><a className="s-btn" href="mailto:info@photopoema.com">info@photopoema.com</a></p>
      <Pendiente>Diseño y canal adicional (formulario, WhatsApp): por definir con 2.0 y Vladimir.</Pendiente>
    </section>
  );
}
