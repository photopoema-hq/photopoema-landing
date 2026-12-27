"use client";
import { useRef, useState } from "react";
import { TIENDA } from "../../../lib/tienda";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function FormularioContacto() {
  const t0 = useRef(typeof performance !== "undefined" ? performance.now() : 0);
  const [estado, setEstado] = useState("listo"); // listo | enviando | ok | error
  const [errores, setErrores] = useState({});

  async function enviar(e) {
    e.preventDefault();
    if (estado === "enviando") return;
    const f = new FormData(e.currentTarget);
    const v = {
      nombre: String(f.get("nombre") || "").trim(),
      email: String(f.get("email") || "").trim(),
      pedido: String(f.get("pedido") || "").trim(),
      mensaje: String(f.get("mensaje") || "").trim(),
    };
    const er = {};
    if (v.nombre.length < 2) er.nombre = "Escribe tu nombre, por favor.";
    if (!EMAIL_RE.test(v.email)) er.email = "Revisa tu correo. Debe verse así: nombre@correo.com";
    if (v.mensaje.length < 10) er.mensaje = "Cuéntanos un poco más para poder ayudarte.";
    setErrores(er);
    if (Object.keys(er).length) {
      const primero = Object.keys(er)[0];
      e.currentTarget.elements[primero]?.focus();
      return;
    }
    setEstado("enviando");
    try {
      const r = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, ref_extra: String(f.get("ref_extra") || ""), t: performance.now() - t0.current }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.status === "ok") { setEstado("ok"); return; }
      if (r.status === 400 && d.errores) { setErrores(d.errores); setEstado("listo"); return; }
      setEstado("error");
    } catch {
      setEstado("error");
    }
  }

  if (estado === "ok") {
    return <p className="s-aviso-ok" role="status">Listo, recibimos tu mensaje. Te respondemos por correo.</p>;
  }

  const inv = (k) => (errores[k] ? { "aria-invalid": "true", "aria-describedby": `e-${k}` } : {});
  return (
    <form className="s-form" onSubmit={enviar} noValidate>
      <div className="s-campo">
        <label htmlFor="c-nombre">Nombre</label>
        <input id="c-nombre" name="nombre" autoComplete="name" maxLength={80} required {...inv("nombre")} />
        {errores.nombre && <p className="s-err" id="e-nombre">{errores.nombre}</p>}
      </div>
      <div className="s-campo">
        <label htmlFor="c-email">Correo</label>
        <input id="c-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={160} required {...inv("email")} />
        {errores.email && <p className="s-err" id="e-email">{errores.email}</p>}
      </div>
      <div className="s-campo">
        <label htmlFor="c-pedido">Número de pedido <span className="s-op">(opcional)</span></label>
        <input id="c-pedido" name="pedido" maxLength={40} autoComplete="off" />
      </div>
      <div className="s-campo">
        <label htmlFor="c-mensaje">Mensaje</label>
        <textarea id="c-mensaje" name="mensaje" maxLength={2000} required {...inv("mensaje")} />
        {errores.mensaje && <p className="s-err" id="e-mensaje">{errores.mensaje}</p>}
      </div>
      <div className="s-hp" aria-hidden="true">
        <label htmlFor="c-extra">No llenar este campo</label>
        <input id="c-extra" name="ref_extra" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="s-nota-form">Usamos tu nombre y correo solo para responder tu mensaje. Lee el <a href={`${TIENDA}/privacidad`}>aviso de privacidad</a>.</p>
      {estado === "error" && (
        <p className="s-aviso-err" role="alert">No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos a info@photopoema.com.</p>
      )}
      <div><button type="submit" className="s-btn" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Enviar mensaje"}</button></div>
    </form>
  );
}
