import Pluma from "../Pluma";
import Formulario from "../Formulario";
import Redes from "../Redes";
import { PROVEEDOR_NOMBRE, DOMICILIO, CORREO, TELEFONO, TEL_HREF, HORARIO } from "../../brand/proveedor";

export const metadata = {
  title: "Lista de espera · photopoema",
  description: "Sé de las primeras personas en saber cuándo abre photopoema.",
  alternates: { canonical: "/lista" },
};

export default function ListaDeEspera() {
  return (
    <>
      <main className="wrap">
        <header className="marca">
          <Pluma />
          <div className="nombre-marca entra d1">
            <p className="wordmark">photopoema</p>
            <span className="filete" aria-hidden="true" />
          </div>
        </header>

        <h1 className="titular entra d2">hay recuerdos que merecen un poema.</h1>
        <p className="frase entra d2"><span>Estamos preparando una nueva forma de</span> <span>regalar lo que sientes.</span></p>
        <p className="invita entra d3">Sé de las primeras personas en saberlo.</p>

        <div className="entra d3" style={{ width: "100%" }}>
          <Formulario />
        </div>

        <div className="entra d4">
          <Redes />
        </div>

        <footer className="pie entra d4">
          <p>
            photopoema · {PROVEEDOR_NOMBRE}, persona física con actividad empresarial · <a href={`mailto:${CORREO}`}>{CORREO}</a>{TELEFONO ? <> · <a href={TEL_HREF}>{TELEFONO}</a> (llamadas y WhatsApp){HORARIO ? <>. Atención personalizada: {HORARIO}</> : null}</> : null}{DOMICILIO ? <> · {DOMICILIO}</> : null}
            <br />
            <a href="/servicio">Qué hacemos</a> · <a href="/privacidad">Aviso de privacidad</a>
          </p>
        </footer>
      </main>
    </>
  );
}
