import Header from "./Header";
import Footer from "./Footer";
import { BORRADOR } from "./config";
import "../../brand/tokens.css";
import "./sitio.css";

// Esqueleto del sitio completo. Rutas fuera del índice de buscadores hasta que Vladimir autorice la apertura.
export const metadata = { robots: { index: false, follow: false } };

export default function SitioLayout({ children }) {
  return (
    <>
      <a href="#contenido" className="s-saltar">Saltar al contenido</a>
      {BORRADOR && <div className="s-borrador" role="note">Vista previa de trabajo · textos pendientes de revisión</div>}
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}
