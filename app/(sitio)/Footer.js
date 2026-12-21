import { PIE } from "./config";
import { CORREO } from "../../brand/proveedor";

// Sin nombre, domicilio ni teléfono: esos datos van solo en /terminos y /privacidad (y teléfono y horario en /contacto y /envios).
export default function Footer() {
  return (
    <footer className="s-footer">
      <div className="s-footer-in">
        <nav aria-label="Pie de página" className="s-footer-nav">
          {PIE.map((n) => (<a key={n.href} href={n.href}>{n.texto}</a>))}
        </nav>
        <p className="s-footer-pie">photopoema · <a href={`mailto:${CORREO}`}>{CORREO}</a></p>
      </div>
    </footer>
  );
}
