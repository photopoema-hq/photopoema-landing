// Pieza de ejemplo con foto de muestra (ilustración), marcada como ejemplo. 2.0 y Giventti sustituyen por piezas reales.
const MARCOS = {
  madera: { marco: "#C9A77C", pase: "#FBF9FD", nombre: "Madera natural · Clásico" },
  negro: { marco: "#1C1C24", pase: "#FFFFFF", nombre: "Negro · Inmersivo" },
  blanco: { marco: "#FFFFFF", pase: "#F4F0E6", nombre: "Blanco · Con dedicatoria" },
};

export default function Pieza({ variante = "madera", titulo, detalle }) {
  const m = MARCOS[variante] || MARCOS.madera;
  return (
    <figure className="s-pieza">
      <div className="s-pieza-marco" style={{ background: m.marco }}>
        <div className="s-pieza-pase" style={{ background: m.pase }}>
          <svg viewBox="0 0 120 150" role="img" aria-label="Foto de muestra de una puesta de sol" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id={`c-${variante}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2E0466" /><stop offset=".55" stopColor="#F60E7E" /><stop offset="1" stopColor="#FE9F27" />
              </linearGradient>
            </defs>
            <rect width="120" height="150" fill={`url(#c-${variante})`} />
            <circle cx="60" cy="92" r="16" fill="#FFE2A8" opacity=".95" />
            <rect y="104" width="120" height="46" fill="#180050" opacity=".55" />
          </svg>
        </div>
      </div>
      {(titulo || detalle) ? (<figcaption>{titulo || m.nombre}{detalle && <><br />{detalle}</>}<br /><em>Foto de ejemplo</em></figcaption>) : null}
    </figure>
  );
}
