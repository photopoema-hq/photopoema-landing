import { APERTURA } from "./config";
import { MI_PEDIDO } from "../../brand/links";

export default function Footer() {
  return (
    <footer className="s-footer">
      <div className="s-footer-in">
        <p className="s-footer-marca">photopoema</p>
        <nav aria-label="Pie de página" className="s-footer-nav">
          <a href="/como-funciona">Cómo funciona</a>
          <a href="/garantia#preguntas">Preguntas frecuentes</a>
          <a href="/envios">Envíos y entrega</a>
          <a href="/garantia">Garantía</a>
          {APERTURA && <a href={MI_PEDIDO}>Mi pedido</a>}
          <a href="/contacto">Contacto</a>
          <a href="/terminos">Términos y condiciones</a>
          <a href="/privacidad">Aviso de privacidad</a>
        </nav>
        <p className="s-footer-pie">© photopoema · <a href="mailto:info@photopoema.com">info@photopoema.com</a></p>
      </div>
    </footer>
  );
}
