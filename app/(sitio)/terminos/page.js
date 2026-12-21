import EnRevision from "../EnRevision";
import Texto from "../Texto";
import { DATOS_COMPLETOS } from "../../../brand/proveedor";
import { APROBADO, SECCIONES, TITULO, VERSION } from "./texto";

export const metadata = {
  title: "Términos y condiciones · photopoema",
  description: "Condiciones para crear y comprar tu pieza en photopoema: pedidos, entrega, cambios, reembolsos y uso de tus fotos.",
  alternates: { canonical: "/terminos" },
  openGraph: { title: "Términos y condiciones · photopoema", description: "Pedidos, entrega, cambios, reembolsos y uso de tus fotos.", url: "/terminos", type: "website", images: ["/og.png"] },
};

export default function Terminos() {
  if (!APROBADO || !DATOS_COMPLETOS) return <EnRevision titulo="Términos y condiciones" />;
  return (
    <section className="s-sec s-sec-angosta s-legal">
      <h1>{TITULO}</h1>
      <p className="s-nota-legal">{VERSION}</p>
      <Texto secciones={SECCIONES} />
    </section>
  );
}
