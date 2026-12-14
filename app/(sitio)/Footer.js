import { APERTURA } from "./config";
import { MI_PEDIDO } from "../../brand/links";
import { PROVEEDOR_NOMBRE, DOMICILIO, CORREO, TELEFONO, TEL_HREF, HORARIO, ES_VISTA_PREVIA } from "../../brand/proveedor";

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
        <p className="s-footer-pie">
          photopoema · {PROVEEDOR_NOMBRE}, persona física con actividad empresarial · <a href={`mailto:${CORREO}`}>{CORREO}</a>
          {TELEFONO ? <> · <a href={TEL_HREF}>{TELEFONO}</a> (llamadas y WhatsApp)</> : ES_VISTA_PREVIA ? <> · [TELEFONO_ATENCION]</> : null}
          {DOMICILIO ? <> · {DOMICILIO}</> : ES_VISTA_PREVIA ? <> · [DOMICILIO_CONSTANCIA]</> : null}
        </p>
        {HORARIO && TELEFONO ? <p className="s-footer-pie">Atención personalizada: {HORARIO}</p> : null}
      </div>
    </footer>
  );
}
