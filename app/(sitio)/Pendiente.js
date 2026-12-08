import { BORRADOR } from "./config";

// Texto o bloque aún no aprobado: visible solo en vista previa; en apertura no se muestra nada.
export default function Pendiente({ children }) {
  if (!BORRADOR) return null;
  return <p className="s-pendiente">{children}</p>;
}
