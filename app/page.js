import Pluma from "./Pluma";
import Formulario from "./Formulario";
import Redes from "./Redes";

export default function Home() {
  return (
    <>
      <div className="luz" aria-hidden="true"><span className="l1" /><span className="l2" /><span className="l3" /></div>
      <main className="wrap">
        <header className="marca">
          <Pluma />
          <p className="wordmark entra d1">photopoema</p>
          <span className="filete entra d1" aria-hidden="true" />
        </header>

        <h1 className="titular entra d2">hay recuerdos que merecen un poema.</h1>
        <p className="frase entra d2">Estamos preparando una nueva forma de regalar lo que sientes.</p>
        <p className="invita entra d3">Sé de las primeras personas en saberlo.</p>

        <div className="entra d3" style={{ width: "100%" }}>
          <Formulario />
        </div>

        <div className="entra d4">
          <Redes />
        </div>

        <footer className="pie entra d4">
          <p className="lema">Mirar, escribir, guardar.</p>
          <p>
            photopoema es una marca operada por Vladimir Alcides Diana Zavala, persona física con actividad empresarial.
            <br />
            <a href="/privacidad">Aviso de privacidad</a> · Contacto: <a href="mailto:info@photopoema.com">info@photopoema.com</a>
          </p>
        </footer>
      </main>
    </>
  );
}
