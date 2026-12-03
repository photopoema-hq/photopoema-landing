import Pluma from "../Pluma";

export const metadata = { title: "Baja · photopoema", robots: { index: false } };

export default async function Baja({ searchParams }) {
  const sp = await searchParams;
  const ok = sp?.ok === "1";
  return (
    <main className="wrap" style={{ paddingTop: 80 }}>
      <Pluma animada={false} />
      <p className="wordmark" style={{ marginTop: 10 }}>photopoema</p>
      <section className="tarjeta" style={{ marginTop: 28 }}>
        <div className="estado">
          {ok ? (
            <>
              <h2>Listo, ya no te escribiremos.</h2>
              <p>Quitamos tu correo de la lista. Si cambias de opinión, puedes registrarte otra vez cuando quieras.</p>
            </>
          ) : (
            <>
              <h2>No pudimos completar la baja.</h2>
              <p>El enlace no es válido o ya expiró. Escríbenos a info@photopoema.com y lo hacemos por ti.</p>
            </>
          )}
        </div>
      </section>
      <p style={{ marginTop: 24 }}><a href="/" className="volver">Volver a photopoema</a></p>
    </main>
  );
}
