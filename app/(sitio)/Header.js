import { CTA, NAV } from "./config";

export default function Header() {
  return (
    <header className="s-header">
      <div className="s-header-in">
        <a href="/" className="s-logo" aria-label="photopoema, ir al inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width="28" height="40" />
          <span>photopoema</span>
        </a>
        <nav aria-label="Principal" className="s-nav">
          {NAV.map((n) => (<a key={n.href} href={n.href}>{n.texto}</a>))}
        </nav>
        <div className="s-header-cta">
          <a href={CTA.href} className="s-btn s-btn-chico">{CTA.texto}</a>
        </div>
      </div>
    </header>
  );
}
