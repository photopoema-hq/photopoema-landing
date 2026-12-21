import Texto from "../Texto";
import { CORREO, DATOS_COMPLETOS } from "../../../brand/proveedor";
import { APROBADO, SECCIONES, TITULO, VERSION } from "./texto";

export const metadata = {
  title: "Términos y condiciones · photopoema",
  description: "Condiciones para crear y comprar tu pieza en photopoema: pedidos, entrega, cambios, reembolsos y uso de tus fotos.",
  alternates: { canonical: "/terminos" },
  openGraph: { title: "Términos y condiciones · photopoema", description: "Pedidos, entrega, cambios, reembolsos y uso de tus fotos.", url: "/terminos", type: "website", images: ["/og.png"] },
};

// En producción el texto se publica solo si está aprobado y no falta ningún dato del proveedor.
// En las vistas previas de Vercel se ve siempre, para revisarlo.
const VISIBLE = process.env.VERCEL_ENV === "preview" || (APROBADO && DATOS_COMPLETOS);

export default function Terminos() {
  if (!VISIBLE) {
    return (
      <section className="s-sec s-sec-angosta">
        <h1>Términos y condiciones</h1>
        <p className="s-lead" style={{ marginTop: 18 }}>Estamos terminando de revisar este texto. Mientras tanto, escríbenos a <a href={`mailto:${CORREO}`}>{CORREO}</a>.</p>
      </section>
    );
  }
  return (
    <section className="s-sec s-sec-angosta s-legal">
      <h1>{TITULO}</h1>
      <p className="s-nota-legal">{VERSION}</p>
      <Texto secciones={SECCIONES} />
    </section>
  );
}
