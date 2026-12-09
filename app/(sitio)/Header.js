import { CTA, NAV, APERTURA } from "./config";
import { MI_PEDIDO } from "../../brand/links";

export default function Header() {
  return (
    <header className="s-header">
      <div className="s-header-in">
        <a href="/inicio" className="s-logo" aria-label="photopoema, ir al inicio">
          <picture><source srcSet="/logo.webp" type="image/webp" /><img src="/logo.png" alt="" width="28" height="40" /></picture>
          <span>photopoema</span>
        </a>
        <nav aria-label="Principal" className="s-nav">
          {NAV.map((n) => (<a key={n.href} href={n.href}>{n.texto}</a>))}
          {APERTURA && <a href={MI_PEDIDO}>Mi pedido</a>}
        </nav>
        <div className="s-header-cta">
          {APERTURA && <a href={MI_PEDIDO} className="s-solo-movil">Mi pedido</a>}
          <a href={CTA.href} className="s-btn s-btn-chico">{CTA.texto}</a>
        </div>
      </div>
    </header>
  );
}
