/* Logo oficial de photopoema (pluma). Animación: se revela de la base a la punta. */
export default function Pluma({ className = "pluma", animada = true }) {
  return (
    <span className={`${className}${animada ? " animada" : ""}`}>
      <picture>
        <source srcSet="/logo.webp" type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" width="364" height="520" alt="photopoema" fetchPriority="high" />
      </picture>
    </span>
  );
}
