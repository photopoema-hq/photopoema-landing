// TEXTO DE TÉRMINOS Y CONDICIONES — para sustituir cuando el abogado apruebe.
// Fuente: A-027 Términos y Condiciones v0.5 (5.0, 8-dic-2026), borrador. Sin las "Notas para el abogado".
// Para publicar la versión aprobada: reemplazar VERSION y SECCIONES, quitar los [corchetes] y poner APROBADO = true.
// Marcadores que se rellenan solos desde las variables de entorno: {{NOMBRE}} {{DOMICILIO}} {{TELEFONO}} {{HORARIO}}.
// Si APROBADO = true y falta alguno, la página no muestra el texto (ver page.js).
// Formato: cada bloque es { p: "texto" } | { ul: [...] } | { ol: [...] }. **negritas** se interpretan.
export const VERSION = "v0.5 (borrador, 8-dic-2026)";
export const APROBADO = false;
export const ACTUALIZACION = "[fecha de publicación]";

export const SECCIONES = [
  { t: "1. Quién te vende y cómo usar estos términos", b: [
    { p: "photopoema es una marca operada por **[nombre completo del responsable: lo entrega 5.0 en el texto v1.0]**, persona física con actividad empresarial (en adelante, \"photopoema\", \"nosotros\"), con domicilio en [domicilio de la constancia de situación fiscal, se completa al publicar]. Contacto: info@photopoema.com, teléfono y WhatsApp {{TELEFONO}} (atención personalizada: {{HORARIO}}). Sitio: photopoema.com." },
    { p: "Al usar el sitio, crear un diseño o hacer un pedido aceptas estos Términos y el Aviso de privacidad (photopoema.com/privacidad). Si no estás de acuerdo, no uses el sitio. Para comprar debes tener al menos 18 años y capacidad legal." },
  ]},
  { t: "2. Qué ofrecemos", b: [
    { p: "photopoema produce piezas impresas y enmarcadas que combinan una fotografía tuya con un poema o una dedicatoria. La pieza se imprime en un taller de impresión, se enmarca con vidrio en un taller de enmarcado y se te **entrega en persona** en la zona de entrega, o por paquetería si estás en el interior de la República. Las imágenes, vistas previas y colores del sitio son una referencia: la impresión puede variar ligeramente por el papel, el proceso y la pantalla. Las medidas finales de cada pieza se muestran antes de pagar [las medidas definitivas se confirman con los marcos disponibles]." },
  ]},
  { t: "3. Cómo se hace un pedido", b: [
    { ol: [
      "Subes tu fotografía, eliges poema o escribes tu dedicatoria, y eliges formato y marco.",
      "Revisas la vista previa. **Tú eres responsable de revisar ortografía, nombres, fechas, recorte y calidad de la imagen.** Si la resolución es baja te lo advertimos, pero la decisión de continuar es tuya.",
      "Marcas las casillas de declaración y de aceptación (ver cláusula 8) y pagas.",
      "Te enviamos un correo de confirmación. El contrato queda celebrado cuando recibes esa confirmación y se acredita el pago.",
    ]},
  ]},
  { t: "4. Precio, impuestos y entrega", b: [
    { ul: [
      "Los precios están en pesos mexicanos e **incluyen IVA**. [Confirmar con el contador antes de publicar.]",
      "**Entrega en persona, zonas A y B.** **Zona A** [lista de alcaldías por confirmar]: entrega local incluida en el precio. **Zona B** [lista por confirmar]: la entrega tiene un costo fijo de [$90, por aprobar; confirmar IVA] que se muestra antes de pagar. Tu código postal te indica la zona.",
      "**Paquetería, zona C (resto de la República).** El costo del envío se muestra como línea separada **antes de que pagues**, según tu código postal [tarifa por zona por definir]. Si tu domicilio no tiene cobertura, te lo decimos antes de pagar.",
      "El monto total a pagar se muestra de forma visible antes de que pagues. No hay cargos ocultos.",
      "Podemos cambiar precios en cualquier momento; el cambio no afecta pedidos ya confirmados.",
    ]},
  ]},
  { t: "5. Pago y factura", b: [
    { p: "Los pagos se procesan con Stripe. photopoema no almacena el número completo de tu tarjeta. Si necesitas factura (CFDI), solicítala dentro del mes calendario de tu compra con tus datos fiscales a info@photopoema.com [o en el formulario del sitio; confirmar plazo con el contador]. Si no la solicitas, podemos incluir la operación en la factura global al público en general que permita la ley." },
  ]},
  { t: "6. Producción y entrega", b: [
    { ul: [
      "**Lotes.** Producimos en dos lotes por semana, **lunes y jueves**. Los pedidos pagados antes de las **12:00 h (hora de la Ciudad de México)** de ese día entran al lote; los demás pasan al siguiente. Cada lote tiene cupo limitado. **No prometemos una fecha de entrega** salvo que la confirmemos por escrito; cuando tu pieza esté lista acordamos contigo el día y la ventana de entrega.",
      "**Entrega en persona (solo a la puerta).** Acordamos contigo un día y una **ventana de [3 horas]** por WhatsApp o correo. Esperamos [15 minutos] en el domicilio. Hacemos **hasta dos intentos de entrega** sin costo; si no logramos entregar por causa tuya, el tercer intento o una reprogramación tiene una tarifa que te avisamos antes de cobrarla [tarifa por definir]. Entregamos a la puerta del domicilio indicado, no dentro de inmuebles. **Entrega a un tercero** solo si lo autorizas por escrito antes. Al entregar te pedimos un código de entrega de 4 dígitos que te enviamos por correo, o una confirmación por escrito, como prueba de entrega. Te invitamos a revisar la pieza en ese momento.",
      "**Paquetería (interior):** te enviaremos seguimiento por correo; el plazo depende de la paquetería.",
      "Debes dar una dirección correcta y completa. [Si el pedido no se puede entregar por dirección errónea o ausencia, podemos cobrar una nueva entrega.]",
      "El riesgo del producto pasa a ti cuando lo recibes y lo revisas en la dirección indicada. Antes de ese momento, la reposición de una pieza dañada es responsabilidad de photopoema.",
    ]},
  ]},
  { t: "7. Producto personalizado: cambios, cancelaciones, reemplazos y reembolsos", b: [
    { ul: [
      "**Cancelación antes de imprimir.** Hasta antes de que enviemos tu archivo a imprimir [hora de corte del lote por definir] puedes pedir el cambio o la cancelación y te reembolsamos el 100 %. Te avisamos por correo cuando empieza la producción.",
      "**Revocación (5 días hábiles).** Conforme al art. 56 de la Ley Federal de Protección al Consumidor, el contrato se perfecciona a los cinco días hábiles contados desde la entrega. Dentro de ese plazo puedes revocar tu consentimiento sin responsabilidad y te reembolsamos el precio pagado. Para ejercerla escríbenos a info@photopoema.com dentro de ese plazo. **Los gastos de devolución a la dirección que te indiquemos corren por tu cuenta** [el abogado confirma]. La pieza debe regresar [en buen estado y con su empaque; el abogado confirma].",
      "**Producto dañado, defectuoso o distinto al diseño aprobado.** Escríbenos a info@photopoema.com dentro de los 5 días hábiles siguientes a recibir tu pieza, con fotos del paquete y de la pieza. Si procede, la reponemos sin costo o, si no es posible, te reembolsamos. Guarda el empaque hasta resolver el caso. Si la pieza te la entregamos en persona, te invitamos a revisarla en ese momento.",
      "**Errores tuyos.** No reponemos por errores que aprobaste en la vista previa (ortografía, nombres, recorte, baja resolución advertida).",
      "**Reembolsos.** Se hacen por el mismo medio de pago, normalmente en [X días hábiles] una vez aprobados; el banco puede tardar más en reflejarlo.",
      "**Derechos que la ley te da.** Lo anterior no limita los derechos que la Ley Federal de Protección al Consumidor te reconoce y que no pueden renunciarse.",
    ]},
  ]},
  { t: "8. Declaraciones y garantías del cliente; indemnidad", b: [
    { p: "**8.1 Declaras y garantizas que, respecto de cada fotografía y texto que subas:**" },
    { ol: [
      "eres su autor o titular de los derechos, o cuentas con autorización suficiente del titular para reproducirla e imprimirla en la pieza;",
      "**respecto de cualquier texto o poema que escribas, subas o elijas fuera de la biblioteca de photopoema**, el texto es de tu autoría, es de dominio público o cuentas con autorización para que se imprima;",
      "cuentas con el consentimiento de las personas identificables que aparecen en ella para que sus imágenes se impriman y se envíen a un taller para producir tu pedido;",
      "si aparecen **menores de edad**, eres su madre, padre o tutor, o cuentas con autorización por escrito de quien ejerce la patria potestad o tutela, y el uso es solo para una pieza de regalo o conmemorativa y no los expone a riesgo ni contraviene su interés superior;",
      "el contenido no es ilícito, no vulnera derechos de autor, imagen, honor, intimidad ni datos personales de nadie, y no contiene material sexual o desnudo, violencia gráfica, discurso de odio, acoso, ni imágenes obtenidas sin consentimiento;",
      "no incluye datos sensibles de terceros, ni tuyos, salvo los que aparezcan inevitablemente en la imagen, y consientes su uso solo para producir tu pieza.",
    ]},
    { p: "**8.2 Revisión y rechazo.** Podemos revisar, rechazar, pausar, suspender o cancelar un pedido, sin responsabilidad para photopoema y con reembolso del precio pagado si aún no se ha enviado a producción [si ya se produjo por una declaración inexacta del cliente, el reembolso se limita al precio menos los costos de producción documentados; el abogado valida esta condición], cuando tengamos indicios razonables de que el contenido incumple esta cláusula, a petición de una persona que aparezca en la imagen, de un titular de derechos o de una autoridad. Podemos conservar el contenido y los datos del pedido el tiempo necesario para atender el reclamo o cumplir una orden de autoridad." },
    { p: "**8.2 bis Obras protegidas.** Si identificamos o sospechamos que un texto es una obra protegida sin autorización, podemos rechazar, pausar o cancelar el pedido, te informaremos y reembolsaremos conforme a la cláusula 8.2. Puedes enviarnos un reclamo o un permiso del titular a info@photopoema.com y lo atenderemos en [plazo]. photopoema revisa los pedidos con un control de calidad y contenido evidente antes de imprimir; esa revisión no garantiza la titularidad de los textos ni sustituye tu declaración." },
    { p: "**8.3 Indemnidad.** Aceptas sacar en paz y a salvo, defender y resarcir a photopoema, a su titular, colaboradores y a los talleres y proveedores que participen en tu pedido, frente a cualquier reclamación, demanda, sanción, daño o gasto razonable (incluidos honorarios de abogados y costas) que derive de: (i) el incumplimiento de las declaraciones de 8.1; (ii) el uso de fotografías, textos o datos de terceros o de menores sin la autorización necesaria; o (iii) tu uso indebido del sitio. Esta obligación subsiste después de terminada la relación. Avisaremos con prontitud de cualquier reclamación y cooperaremos de manera razonable en la defensa a tu costa." },
    { p: "**8.4 Alcance.** La indemnidad no aplica a daños causados por culpa o dolo de photopoema o de sus proveedores, y no limita los derechos irrenunciables que la ley reconoce al consumidor." },
  ]},
  { t: "9. Tus fotografías y textos: titularidad y licencia limitada", b: [
    { p: "Conservas todos los derechos sobre tus fotografías y sobre los textos que escribas o subas. photopoema no adquiere su titularidad. Al subirlos nos otorgas una licencia no exclusiva, gratuita y limitada para reproducirlos únicamente en el pedido que realizas y en los pasos necesarios de producción y entrega: impresión, enmarcado, revisión de calidad y reposición si el pedido llega dañado, incluido su envío a un taller aliado. No los usamos para publicidad, portafolio ni redes, no los publicamos, no los agregamos al catálogo y no los vendemos sin un permiso aparte, expreso y por escrito para ese caso concreto. La licencia termina cuando los suprimimos (90 días después de la entrega, salvo lo que la ley nos obligue a conservar; ver el Aviso de privacidad)." },
  ]},
  { t: "10. Poemas y contenido de photopoema", b: [
    { ul: [
      "Los poemas y textos que photopoema ofrece pertenecen a sus autores o están en dominio público. Los compras para uso personal, impresos en tu pieza. No adquieres derechos para reproducirlos, revenderlos, publicarlos ni usarlos comercialmente.",
      "Respetamos los derechos morales de los autores, incluido su nombre cuando corresponda y la integridad del texto. [El texto de un poema no se modifica sin permiso del autor; confirmar con cada contrato de licencia.]",
      "El sitio, la marca photopoema, los logotipos, el diseño y el software son de photopoema o de sus licenciantes. No puedes copiarlos ni usarlos sin permiso escrito.",
      "**Origen del poema.** Biblioteca de photopoema (libre de derechos): se imprime con crédito de autor, título y libro y no requiere declaración de derechos del cliente. Texto propio o de un tercero: requiere tu declaración (cláusula 8.1) y puede pasar por revisión manual antes de imprimir. No se imprimen obras con derechos vigentes sin autorización del titular.",
    ]},
  ]},
  { t: "11. Uso prohibido", b: [
    { p: "No puedes usar el sitio para actividades ilícitas, para subir contenido prohibido en 8.1, suplantar a otra persona, intentar acceder a datos o sistemas de otros, interferir con el funcionamiento del sitio, extraer datos de forma automatizada ni revender piezas como si fueran tuyas sin acuerdo escrito." },
  ]},
  { t: "12. Privacidad", b: [
    { p: "Tratamos tus datos conforme al Aviso de privacidad, donde explicamos qué datos recibimos, con quién los compartimos (incluidos talleres, **las personas de photopoema que entregan tu pedido, la paquetería**, Stripe y proveedores de tecnología, algunos fuera de México), cuánto los conservamos (fotos originales y diseño de pedidos pagados: 90 días después de la entrega) y cómo ejercer tus derechos ARCO. Usamos tu nombre, dirección y teléfono solo para entregar tu pedido." },
  ]},
  { t: "13. Responsabilidad", b: [
    { ul: [
      "photopoema responde por los defectos de fabricación y por el incumplimiento del pedido en los términos de la ley y de estos Términos.",
      "No respondemos por retrasos o daños causados por casos fortuitos o fuerza mayor, huelgas, fallas de terceros fuera de nuestro control, ni por datos erróneos que tú proporciones.",
      "Salvo dolo o lo que la ley no permita limitar, la responsabilidad total de photopoema por un pedido se limita al precio que pagaste por él.",
    ]},
  ]},
  { t: "14. Cambios a estos términos", b: [
    { p: "Podemos actualizar estos Términos. Los cambios aplican a pedidos hechos después de su publicación con fecha. Los pedidos ya confirmados se rigen por la versión vigente al confirmarse." },
  ]},
  { t: "15. Ley aplicable y jurisdicción", b: [
    { p: "Estos Términos se rigen por las leyes de los Estados Unidos Mexicanos. Para dudas o quejas escríbenos primero a info@photopoema.com; buscaremos resolver en [10 días hábiles]. Si no se resuelve, puedes acudir a la Procuraduría Federal del Consumidor. Para la interpretación y el cumplimiento, las partes se someten a los tribunales competentes de la Ciudad de México, sin perjuicio de los derechos del consumidor a acudir ante la autoridad que le corresponda por ley." },
  ]},
];
