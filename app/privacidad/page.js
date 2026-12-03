export const metadata = {
  title: "Aviso de privacidad · photopoema",
  description: "Cómo trata photopoema los datos de la lista de espera: qué pedimos, para qué y cómo ejercer tus derechos ARCO.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  return (
    <main className="doc">
      <a href="/" className="volver">← Volver a photopoema</a>
      <h1>Aviso de privacidad</h1>
      <p><strong>Lista de espera de photopoema.com</strong> · Versión landing-v0.2 · Última actualización: 3 de diciembre de 2026</p>
      <p className="borrador">Borrador basado en el documento A-027 v0.2, pendiente de revisión legal. No constituye asesoría legal.</p>

      <h2>1. Quién es responsable de tus datos</h2>
      <p>
        El responsable es <strong>Vladimir Alcides Diana Zavala</strong>, persona física con actividad empresarial que opera la marca photopoema,
        con domicilio en Calle Antonio Solís 39, Interior 12, Colonia Obrera, C.P. 06800, alcaldía Cuauhtémoc, Ciudad de México, México.
        Contacto de privacidad: <a href="mailto:info@photopoema.com">info@photopoema.com</a>.
      </p>

      <h2>2. Qué datos te pedimos</h2>
      <table>
        <thead><tr><th>Dato</th><th>¿Obligatorio?</th></tr></thead>
        <tbody>
          <tr><td>Nombre</td><td>Sí</td></tr>
          <tr><td>Correo electrónico</td><td>Sí</td></tr>
          <tr><td>WhatsApp (número de celular)</td><td>No, es opcional</td></tr>
          <tr><td>Datos técnicos: de qué página o red llegaste (parámetros UTM y página de origen), tipo de navegador y una huella cifrada (hash con sal) de tu dirección IP para evitar abusos, que se borra automáticamente a los 30 días</td><td>Se obtienen automáticamente</td></tr>
        </tbody>
      </table>
      <p>No te pedimos datos personales sensibles.</p>

      <h2>3. Para qué los usamos</h2>
      <p><strong>Finalidad necesaria:</strong> registrarte en la lista de espera y avisarte, por correo y, si nos diste tu número, por WhatsApp, cuando photopoema abra. Tu WhatsApp solo se usa para ese aviso.</p>
      <p><strong>Finalidades opcionales</strong> (solo si marcas la casilla de novedades): enviarte novedades y comunicaciones de photopoema. También usamos datos agregados de origen (de qué red llegaste) para saber qué canales funcionan mejor.</p>
      <p>Si no quieres las finalidades opcionales, no marques la casilla o escríbenos; eso no afecta tu lugar en la lista.</p>

      <h2>4. Con quién compartimos tus datos</h2>
      <p>No vendemos tus datos. Los tratan, por cuenta de photopoema y solo para operar la lista, estos proveedores de tecnología:</p>
      <table>
        <thead><tr><th>Proveedor</th><th>Para qué</th><th>Ubicación</th></tr></thead>
        <tbody>
          <tr><td>Vercel</td><td>Alojamiento del sitio</td><td>Estados Unidos</td></tr>
          <tr><td>Supabase</td><td>Base de datos de la lista</td><td>Estados Unidos</td></tr>
          <tr><td>Resend</td><td>Envío de correos</td><td>Estados Unidos</td></tr>
          <tr><td>Hostinger</td><td>Dominio y correo info@photopoema.com</td><td>Por confirmar</td></tr>
        </tbody>
      </table>
      <p>Como estos proveedores operan fuera de México, al aceptar este aviso consientes esa transferencia, necesaria para operar la lista. También podemos entregar datos a una autoridad cuando una ley lo exija.</p>

      <h2>5. Tus derechos ARCO</h2>
      <p>Puedes pedir el <strong>Acceso</strong> a tus datos, su <strong>Rectificación</strong>, su <strong>Cancelación</strong> u <strong>Oponerte</strong> a su uso, así como revocar tu consentimiento o limitar su uso.</p>
      <p>Escribe a <a href="mailto:info@photopoema.com?subject=Derechos%20ARCO">info@photopoema.com</a> con el asunto “Derechos ARCO”, tu nombre, el correo con el que te registraste y lo que pides. Para confirmar tu identidad te enviaremos un código a ese correo. Te responderemos en un máximo de 20 días hábiles y, si procede, lo haremos efectivo en los 15 días hábiles siguientes. Es gratuito.</p>
      <p>Si consideras que no se atendió tu solicitud, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno, autoridad en materia de protección de datos personales en posesión de particulares.</p>

      <h2>6. Cómo darte de baja</h2>
      <p>Cada correo trae un enlace para darte de baja en un clic. También puedes escribirnos a <a href="mailto:info@photopoema.com">info@photopoema.com</a>.</p>

      <h2>7. Cuánto tiempo guardamos tus datos</h2>
      <p>Hasta que te des de baja o, como máximo, 12 meses después de que abramos las ventas si no compras. Después los eliminamos.</p>

      <h2>8. Cómo los protegemos</h2>
      <p>La comunicación con el sitio viaja cifrada (HTTPS). La base de datos no es de lectura pública: solo el servidor del sitio puede escribir en ella, y el acceso interno está restringido al responsable.</p>

      <h2>9. Cookies</h2>
      <p>Esta página no usa cookies de publicidad ni de rastreo.</p>

      <h2>10. Cambios a este aviso</h2>
      <p>Publicaremos cualquier cambio aquí, en photopoema.com/privacidad, con su fecha. Si cambia para qué usamos tus datos, te avisaremos por correo.</p>

      <p style={{ marginTop: 34 }}><a href="/" className="volver">← Volver a photopoema</a></p>
    </main>
  );
}
