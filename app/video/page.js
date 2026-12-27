import { TIENDA } from "../../lib/tienda";
import Pluma from "../Pluma";

export const metadata = {
  title: "Un video corto · photopoema",
  robots: { index: false, follow: false },
  alternates: { canonical: "/video" },
};

// Página del video de invitación (enlazada desde el correo y WhatsApp). MP4 alojado en photopoema.com.
// El botón lleva al registro conservando los UTM que traiga la visita.
const PERMITIDOS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
const DEFECTO = { utm_source: "encuesta", utm_medium: "video", utm_campaign: "video_vladimir" };

export default async function Video({ searchParams }) {
  const sp = (await searchParams) || {};
  const q = new URLSearchParams(DEFECTO);
  for (const k of PERMITIDOS) {
    const v = Array.isArray(sp[k]) ? sp[k][0] : sp[k];
    if (typeof v === "string" && /^[\w.\-]{1,60}$/.test(v)) q.set(k, v.toLowerCase());
  }
  return (
    <main className="wrap" style={{ paddingTop: 48 }}>
      <Pluma animada={false} />
      <p className="wordmark" style={{ marginTop: 10 }}>photopoema</p>
      <section className="tarjeta" style={{ marginTop: 24, padding: 14 }}>
        <video
          controls
          playsInline
          preload="metadata"
          poster="/video/invitacion-poster.jpg"
          src="/video/invitacion.mp4"
          style={{ display: "block", width: "100%", maxHeight: "72vh", aspectRatio: "9 / 16", objectFit: "contain", background: "#180050", borderRadius: 14 }}
        >
          Tu navegador no puede reproducir el video.
        </video>
      </section>
      <p className="invita" style={{ marginTop: 22, marginBottom: 0 }}>Si quieres ser de los primeros en saberlo, deja tus datos aquí:</p>
      <a href={`/?${q.toString()}`} className="enviar-link" style={{ display: "inline-block", marginTop: 12, fontWeight: 700, fontSize: 17, color: "#fff", textDecoration: "none", borderRadius: 999, padding: "14px 44px", background: "linear-gradient(90deg, #2E0466, #9A0A73 55%, #F60E7E)", boxShadow: "0 10px 24px -10px rgba(246,14,126,.55)" }}>
        Quiero saberlo
      </a>
      <p className="aviso-corto" style={{ marginTop: 22 }}><a href={`${TIENDA}/privacidad`}>Aviso de privacidad</a></p>
    </main>
  );
}
