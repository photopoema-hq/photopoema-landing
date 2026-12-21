import { CORREO } from "../../brand/proveedor";

// Lo que se ve si un texto legal no está aprobado o le falta un dato del proveedor.
export default function EnRevision({ titulo }) {
  return (
    <section className="s-sec s-sec-angosta">
      <h1>{titulo}</h1>
      <p className="s-lead" style={{ marginTop: 18 }}>Estamos terminando de revisar este texto. Mientras tanto, escríbenos a <a href={`mailto:${CORREO}`}>{CORREO}</a>.</p>
    </section>
  );
}
