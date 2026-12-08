import { BORRADOR } from "./config";

// Texto real pero aún sin visto bueno legal: se ve solo en vista previa, con etiqueta; en apertura no se muestra.
export default function Borrador({ children, etiqueta = "Borrador en revisión legal (9-dic)" }) {
  if (!BORRADOR) return null;
  return (
    <div className="s-borr">
      <span className="s-borr-tag">{etiqueta}</span>
      {children}
    </div>
  );
}
