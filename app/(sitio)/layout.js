import Header from "./Header";
import Footer from "./Footer";
import "../../brand/tokens.css";
import "./sitio.css";

export default function SitioLayout({ children }) {
  return (
    <>
      <a href="#contenido" className="s-saltar">Saltar al contenido</a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}
