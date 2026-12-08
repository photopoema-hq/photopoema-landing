import { BORRADOR } from "./config";

// items: { p: pregunta, r: respuesta aprobada | null, borrador?: respuesta en revisión (solo vista previa) }
export default function Faq({ items }) {
  const visibles = items
    .map((it) => ({ p: it.p, texto: it.r || (BORRADOR ? it.borrador : null), pendiente: !it.r }))
    .filter((it) => it.texto || BORRADOR);
  return (
    <div className="s-faq">
      {visibles.map((it) => (
        <details key={it.p}>
          <summary>{it.p}</summary>
          <div className="s-resp">
            {it.texto ? <p>{it.texto}{it.pendiente ? " (borrador en revisión)" : ""}</p> : <p className="s-pendiente">Texto por confirmar con 2.0.</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
