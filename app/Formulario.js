"use client";
import { useEffect, useRef, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizaWhatsApp(v) {
  const d = (v || "").replace(/\D/g, "");
  if (!d) return "";
  if (d.length === 10) return "+52" + d;
  if (d.length === 12 && d.startsWith("52")) return "+" + d;
  if (d.length === 13 && d.startsWith("521")) return "+52" + d.slice(3);
  return null; // inválido
}

// Sugerencia de dominio mal escrito ("gmial.com" → "gmail.com"). Solo sugiere, nunca bloquea.
const DOMINIOS = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com", "yahoo.com.mx", "icloud.com", "live.com", "live.com.mx", "hotmail.es", "outlook.es", "me.com", "prodigy.net.mx"];
function distancia(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[m][n];
}
export function sugerenciaCorreo(email) {
  const e = (email || "").trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at < 1) return "";
  const usuario = e.slice(0, at), dom = e.slice(at + 1);
  if (!dom || DOMINIOS.includes(dom)) return "";
  let mejor = "", min = 3;
  for (const c of DOMINIOS) {
    const k = distancia(dom, c);
    if (k < min) { min = k; mejor = c; }
  }
  return mejor && min <= 2 ? `${usuario}@${mejor}` : "";
}

const URL_COMPARTIR = "https://photopoema.com/?utm_source=compartir&utm_medium=boton";
const TEXTO_COMPARTIR = "Hay recuerdos que merecen un poema. photopoema prepara una nueva forma de regalar lo que sientes. Entérate primero:";

// Botón "Compartir": menú nativo del teléfono si existe; si no, enlace directo a WhatsApp.
function Compartir() {
  const [nativo, setNativo] = useState(false);
  useEffect(() => { setNativo(typeof navigator !== "undefined" && typeof navigator.share === "function"); }, []);
  async function compartir() {
    try { await navigator.share({ title: "photopoema", text: TEXTO_COMPARTIR, url: URL_COMPARTIR }); } catch { /* cancelado */ }
  }
  if (nativo) return <button type="button" className="compartir" onClick={compartir}>Compartir con alguien especial</button>;
  return <a className="compartir" href={"https://wa.me/?text=" + encodeURIComponent(TEXTO_COMPARTIR + " " + URL_COMPARTIR)} target="_blank" rel="noopener noreferrer">Compartir por WhatsApp</a>;
}

export default function Formulario() {
  const [f, setF] = useState({ nombre: "", email: "", whatsapp: "", consent: false, novedades: false, ref_extra: "" });
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("listo"); // listo | enviando | exito | duplicado | error
  const [msg, setMsg] = useState("");
  const [nombreOk, setNombreOk] = useState("");
  const origen = useRef({});
  const inicio = useRef(Date.now());

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    origen.current = {
      utm_source: p.get("utm_source") || "",
      utm_medium: p.get("utm_medium") || "",
      utm_campaign: p.get("utm_campaign") || "",
      utm_content: p.get("utm_content") || "",
      utm_term: p.get("utm_term") || "",
      referrer: document.referrer || "",
      page: window.location.pathname + window.location.search,
    };
  }, []);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  function valida() {
    const e = {};
    if (f.nombre.trim().length < 2) e.nombre = "Escribe tu nombre, por favor.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Revisa tu correo. Debe verse así: nombre@correo.com";
    if (f.whatsapp.trim() && normalizaWhatsApp(f.whatsapp) === null) e.whatsapp = "Escribe los 10 números de tu celular, sin el +52.";
    if (!f.consent) e.consent = "Para avisarte necesitamos que aceptes el aviso de privacidad.";
    return e;
  }

  async function enviar(ev) {
    ev.preventDefault();
    const e = valida();
    setErrores(e);
    if (Object.keys(e).length) {
      const primero = document.getElementById("f-" + Object.keys(e)[0]);
      primero && primero.focus();
      return;
    }
    setEstado("enviando");
    setMsg("");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, whatsapp: normalizaWhatsApp(f.whatsapp) || "", t: Date.now() - inicio.current, ...origen.current }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.status === "ok") {
        setNombreOk(f.nombre.trim().split(" ")[0]);
        setEstado("exito");
      } else if (r.ok && data.status === "duplicado") {
        setNombreOk(f.nombre.trim().split(" ")[0]);
        setEstado("duplicado");
      } else if (r.status === 400 && data.errores) {
        setErrores(data.errores);
        setEstado("listo");
      } else if (r.status === 429) {
        setEstado("error");
        setMsg("Recibimos muchos intentos seguidos. Espera unos minutos y vuelve a intentarlo.");
      } else {
        setEstado("error");
        setMsg("Algo falló de nuestro lado. Inténtalo otra vez en un momento.");
      }
    } catch {
      setEstado("error");
      setMsg("No pudimos conectarnos. Revisa tu internet e inténtalo otra vez.");
    }
  }

  if (estado === "exito" || estado === "duplicado") {
    return (
      <section className="tarjeta" aria-live="polite">
        <div className="estado">
          {estado === "exito" ? (
            <>
              <h2>¡Gracias, {nombreOk}!</h2>
              <p>Ya estás en la lista. Te escribiremos muy pronto.</p>
              <p className="paso">Te enviamos un mensaje de bienvenida; si no lo ves, revisa promociones o spam.</p>
              <Compartir />
            </>
          ) : (
            <>
              <h2>¡Hola de nuevo, {nombreOk}!</h2>
              <p>Este correo ya está en la lista. No tienes que hacer nada más: te avisaremos.</p>
              <Compartir />
            </>
          )}
        </div>
      </section>
    );
  }

  const enviando = estado === "enviando";
  return (
    <form className="tarjeta" onSubmit={enviar} noValidate aria-describedby="aviso-corto">
      {estado === "error" && <div className="alerta error" role="alert">{msg}</div>}

      <div className="campo">
        <label htmlFor="f-nombre">Tu nombre</label>
        <input id="f-nombre" type="text" autoComplete="given-name" maxLength={80} value={f.nombre} onChange={set("nombre")} aria-invalid={!!errores.nombre} aria-describedby={errores.nombre ? "e-nombre" : undefined} placeholder="¿Cómo te llamas?" />
        {errores.nombre && <div className="err" id="e-nombre">{errores.nombre}</div>}
      </div>

      <div className="campo">
        <label htmlFor="f-email">Tu correo</label>
        <input id="f-email" type="email" inputMode="email" autoComplete="email" maxLength={160} value={f.email} onChange={set("email")} aria-invalid={!!errores.email} aria-describedby={errores.email ? "e-email" : undefined} placeholder="nombre@correo.com" />
        {errores.email && <div className="err" id="e-email">{errores.email}</div>}
        {!errores.email && sugerenciaCorreo(f.email) && (
          <div className="ayuda sugerencia" aria-live="polite">
            ¿Quisiste decir{" "}
            <button type="button" className="sugerir" onClick={() => setF({ ...f, email: sugerenciaCorreo(f.email) })}>{sugerenciaCorreo(f.email)}</button>?
          </div>
        )}
      </div>

      <div className="campo">
        <label htmlFor="f-whatsapp">Tu WhatsApp <small>(opcional)</small></label>
        <div className="tel">
          <span className="lada" aria-hidden="true">+52</span>
          <input id="f-whatsapp" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={16} value={f.whatsapp} onChange={set("whatsapp")} aria-invalid={!!errores.whatsapp} aria-describedby={errores.whatsapp ? "e-whatsapp" : "a-whatsapp"} placeholder="55 1234 5678" />
        </div>
        {errores.whatsapp ? <div className="err" id="e-whatsapp">{errores.whatsapp}</div> : <div className="ayuda" id="a-whatsapp">Solo lo usaremos para avisarte del lanzamiento.</div>}
      </div>

      <div className="trampa" aria-hidden="true">
        <label htmlFor="f-ref-extra">Referencia interna</label>
        <input id="f-ref-extra" name="ref_extra" type="text" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" value={f.ref_extra} onChange={set("ref_extra")} />
      </div>

      <label className="check">
        <input id="f-consent" type="checkbox" checked={f.consent} onChange={set("consent")} aria-invalid={!!errores.consent} />
        <span>He leído el <a href="/privacidad" target="_blank" rel="noopener">aviso de privacidad</a> y acepto que usen mis datos para avisarme del lanzamiento de photopoema.</span>
      </label>
      {errores.consent && <div className="err" style={{ marginTop: -6, marginBottom: 10 }}>{errores.consent}</div>}

      <label className="check">
        <input type="checkbox" checked={f.novedades} onChange={set("novedades")} />
        <span>Quiero recibir novedades de photopoema (opcional).</span>
      </label>

      <button className="enviar" type="submit" disabled={enviando}>
        {enviando ? (<><span className="spinner" aria-hidden="true" />Enviando…</>) : "Avísame"}
      </button>

      <p className="aviso-corto" id="aviso-corto">
        Responsable: photopoema. Usamos tu nombre, correo y, si lo das, tu WhatsApp para avisarte del lanzamiento. Puedes darte de baja cuando quieras desde cualquier correo o en info@photopoema.com. <a href="/privacidad">Aviso de privacidad</a>.
      </p>
    </form>
  );
}
