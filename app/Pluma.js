import { QUILL_D, QUILL_VIEWBOX } from "../lib/quillPath";

export default function Pluma({ className = "pluma", animada = true }) {
  return (
    <svg className={className} viewBox={QUILL_VIEWBOX} role="img" aria-label="pluma de photopoema" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ppg" x1="150" y1="1700" x2="1330" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2E0466" />
          <stop offset=".42" stopColor="#F60E7E" />
          <stop offset=".7" stopColor="#FD6540" />
          <stop offset="1" stopColor="#FE9F27" />
        </linearGradient>
      </defs>
      {animada && <path className="raquis" pathLength="1" d="M140 1930 Q 430 1290 935 470" />}
      {animada && <path className="contorno" pathLength="1" d={QUILL_D} />}
      <path className={animada ? "relleno" : undefined} fill="url(#ppg)" d={QUILL_D} />
    </svg>
  );
}
