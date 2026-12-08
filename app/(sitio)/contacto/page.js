export const metadata = {
  title: "Contacto · photopoema",
  description: "Escríbenos a info@photopoema.com.",
  alternates: { canonical: "/contacto" },
  openGraph: { title: "Contacto · photopoema", description: "Escríbenos a info@photopoema.com.", url: "/contacto", type: "website", images: ["/og.png"] },
};

export default function Contacto() {
  return (
    <section className="s-sec s-sec-angosta">
      <h1>Contacto</h1>
      <p className="s-lead" style={{ marginTop: 18 }}>Escríbenos y con gusto te ayudamos.</p>
      <p style={{ marginTop: 18 }}><a className="s-btn" href="mailto:info@photopoema.com">info@photopoema.com</a></p>
    </section>
  );
}
