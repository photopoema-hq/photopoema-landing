import EnRevision from "../EnRevision";
import Texto from "../Texto";
import { DATOS_COMPLETOS } from "../../../brand/proveedor";
import { SECCIONES, TITULO, VERSION } from "./texto";

export const metadata = {
  title: "Aviso de privacidad · photopoema",
  description: "Qué datos trata photopoema, para qué, con quién los comparte, cuánto los conserva y cómo ejercer tus derechos ARCO.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  if (!DATOS_COMPLETOS) return <EnRevision titulo="Aviso de privacidad" />;
  return (
    <section className="s-sec s-sec-angosta s-legal">
      <h1>{TITULO}</h1>
      <p className="s-nota-legal">{VERSION}</p>
      <Texto secciones={SECCIONES} />
    </section>
  );
}
