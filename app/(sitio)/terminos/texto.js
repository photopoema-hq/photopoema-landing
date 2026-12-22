// Texto final de A-027 (22-dic-2026) y A-031 v2 (cupones). Datos del proveedor: {{VARIABLE}}, se sustituyen al mostrar (ver ../Texto.js).
// APROBADO solo en la vista previa hasta que 1.2 confirme la cláusula 2 de cupones. Si falta un dato del proveedor, la página muestra "en revisión" en lugar del texto.
export const APROBADO = process.env.VERCEL_ENV === "preview";
export const TITULO = "Términos y Condiciones de photopoema";
export const VERSION = "Versión 1.2 · Última actualización: 22 de diciembre de 2026";

export const SECCIONES = [
  {
    "t": "1. Quién te vende y cómo usar estos términos",
    "b": [
      {
        "p": "photopoema es una marca operada por {{RESPONSABLE}} (en adelante, \"photopoema\" o \"nosotros\"), con domicilio en {{DOMICILIO_CONSTANCIA}}. Contacto: info@photopoema.com y {{TELEFONO_ATENCION}} (llamadas). Atención personalizada: {{HORARIO_ATENCION}}. Puedes hacer tu pedido en el sitio a cualquier hora, todos los días. Sitio: photopoema.com."
      },
      {
        "p": "Al usar el sitio, crear un diseño o hacer un pedido aceptas estos Términos y el Aviso de privacidad (photopoema.com/privacidad). Si no estás de acuerdo, no uses el sitio. Para comprar debes tener al menos 18 años y capacidad legal."
      }
    ]
  },
  {
    "t": "2. Qué ofrecemos",
    "b": [
      {
        "p": "photopoema produce piezas impresas y enmarcadas que combinan una fotografía tuya con un poema o una dedicatoria. La pieza se imprime en un taller de impresión, se enmarca con vidrio en un taller de enmarcado y se te entrega en persona en la zona de entrega. Las imágenes, vistas previas y colores del sitio son una referencia: la impresión puede variar ligeramente por el papel, el proceso y la pantalla. Las medidas de cada pieza (8x10 y 11x14 pulgadas) se muestran en pulgadas, con su equivalencia en centímetros, antes de pagar."
      }
    ]
  },
  {
    "t": "3. Cómo se hace un pedido",
    "b": [
      {
        "ol": [
          "Subes tu fotografía, eliges poema o escribes tu dedicatoria, y eliges formato y marco.",
          "Revisas la vista previa. Tú eres responsable de revisar ortografía, nombres, fechas, recorte y calidad de la imagen. Si la resolución es baja te lo advertimos, pero la decisión de continuar es tuya.",
          "Marcas las casillas de declaración y de aceptación (ver cláusula 8) y pagas.",
          "Te enviamos un correo de confirmación. El contrato queda celebrado cuando recibes esa confirmación y se acredita el pago.",
          "Te avisamos por correo cuando tu pedido entra a producción y cuando está listo para entregarse."
        ]
      }
    ]
  },
  {
    "t": "4. Precio, impuestos y entrega",
    "b": [
      {
        "ul": [
          "Los precios están en pesos mexicanos e incluyen IVA. Si pides factura, el IVA aparece desglosado en ella.",
          "El precio que ves antes de pagar es el total que pagas. No hay cargos ocultos ni comisión por pagar con tarjeta.",
          "**Entrega en persona en la Ciudad de México y en Nezahualcóyotl, Estado de México.** En la zona A, la entrega local está incluida en el precio. En la zona B, la entrega tiene un costo fijo de $90, con IVA incluido, que se suma al precio y se muestra antes de que pagues. Tu código postal te indica la zona: escríbelo en el carrito antes de pagar.",
          "**Fuera de las zonas A y B.** Por ahora no entregamos en otras zonas. Si tu código postal está fuera de ellas, el sitio no te permite pagar y puedes dejarnos tu correo para avisarte cuando lleguemos.",
          "Podemos cambiar precios en cualquier momento; el cambio no afecta pedidos ya confirmados."
        ]
      }
    ]
  },
  {
    "t": "4 bis. Cupones y promociones",
    "b": [
      {
        "p": "**1. Qué es.** Un cupón es un código que te da un porcentaje de descuento sobre el precio de las piezas de tu pedido, con IVA incluido. No aplica al cargo de entrega."
      },
      {
        "p": "**2. Es personal.** Te lo damos a ti y se vincula a tu correo o contacto. Si se intenta usar desde otra cuenta o se comparte públicamente, photopoema puede no aceptarlo."
      },
      {
        "p": "**3. Un solo uso.** Cada código se usa una sola vez, en un solo pedido. Solo puedes usar un cupón por pedido, y no se combina con otros cupones ni promociones."
      },
      {
        "p": "**4. Vigencia.** Funciona hasta la fecha que te indicamos cuando recibes el código. El código de lanzamiento vale hasta el 28 de febrero de 2027, inclusive. Pasada la fecha, ya no se acepta. Se aplica al pagar; no se puede aplicar a un pedido ya pagado."
      },
      {
        "p": "**5. Sin valor en dinero.** No se canjea por dinero ni por otros productos o servicios."
      },
      {
        "p": "**6. Lo ves antes de pagar.** El resumen de tu pedido muestra el precio, el descuento y el total a pagar antes de que pagues."
      },
      {
        "p": "**7. Tus derechos no cambian.** Con cupón, la garantía, el plazo de entrega, la cancelación, el reembolso por retraso y la revocación funcionan igual. Cuando te toque un reembolso, te devolvemos lo que efectivamente pagaste, ya con el descuento. Los porcentajes de reembolso por retraso se calculan sobre lo que pagaste por la pieza."
      },
      {
        "p": "**8. Si el pedido se cancela o se reembolsa.** El cupón ya usado no se repone, salvo que la cancelación o el reembolso se deba a un retraso o error de photopoema; en ese caso te damos un cupón equivalente con vigencia nueva."
      },
      {
        "p": "**9. Factura.** El CFDI se emite por el monto que pagaste."
      },
      {
        "p": "**10. Respeto de la promoción.** Un cupón se respeta en las condiciones con que te lo dimos. Solo podemos desactivar un código sin usar si detectamos uso indebido (por ejemplo, intentos de adivinar códigos) o un error técnico evidente de sistema al generarlo (por ejemplo, un porcentaje o vigencia manifiestamente equivocados). En caso de error técnico nuestro, te avisaremos por el mismo medio y te enviaremos un nuevo código corregido con las condiciones reales ofrecidas."
      }
    ]
  },
  {
    "t": "5. Pago y factura",
    "b": [
      {
        "p": "Los pagos se procesan con Stripe. photopoema no almacena el número completo de tu tarjeta. Si necesitas factura (CFDI), solicítala escribiendo a info@photopoema.com con tu número de pedido y tus datos fiscales, a más tardar el último día del mes calendario en que pagaste (por ejemplo, si pagas el 21 de diciembre, hasta el 31 de diciembre). Pasado ese plazo ya no podremos emitirla a tu nombre. Si no la solicitas, tu compra se incluye en la factura global al público en general que permite la ley."
      }
    ]
  },
  {
    "t": "6. Producción y entrega",
    "b": [
      {
        "ul": [
          "**Producción.** Producimos cada pedido bajo demanda, en cantidades pequeñas. Te avisamos por correo cuando tu pedido entra a producción.",
          "**Plazo de entrega.** El sitio no te promete un día de entrega. Tu pedido debe estar listo para entregarse a más tardar 10 días hábiles después de que se acredite tu pago. No cuentan los días en que esperamos algo de ti, por ejemplo que corrijas tu foto o confirmes tu dirección. Cuando tu pieza esté lista, acordamos contigo por correo el día y la ventana horaria de entrega. Si nos pasamos del plazo, aplica la cláusula 7.6.",
          "**Aviso de temporada.** Los pedidos hechos en diciembre de 2026 no tienen garantía de entrega antes del 25 de diciembre.",
          "**Entrega en persona (solo a la puerta).** Acordamos contigo por correo un día y una ventana horaria de 3 horas. Esperamos 15 minutos en el domicilio. Hacemos hasta dos intentos de entrega sin costo; si por causa tuya no logramos entregar, acordamos contigo una nueva fecha, sin costo en esta etapa de lanzamiento. Entregamos a la puerta del domicilio indicado, no dentro de inmuebles. Entrega a un tercero solo si lo autorizas por escrito antes. Como prueba de entrega te pedimos que firmes una hoja de entrega o, en su lugar, tomamos una foto de la pieza entregada (sin rostros ni fachada). Te invitamos a revisar la pieza en ese momento.",
          "Debes dar una dirección correcta y completa.",
          "El riesgo del producto pasa a ti cuando lo recibes y lo revisas en la dirección indicada. Antes de ese momento, la reposición de una pieza dañada es responsabilidad de photopoema."
        ]
      }
    ]
  },
  {
    "t": "7. Producto personalizado: cambios, cancelaciones, reemplazos y reembolsos",
    "b": [
      {
        "p": "**7.1 Cancelación y cambios antes de producción.** Puedes pedir el cambio o la cancelación de tu pedido y te reembolsamos el 100 %, dentro de las 24 horas siguientes a tu pago, o antes de que entre a producción, lo que ocurra primero. Te avisamos por correo cuando empieza la producción."
      },
      {
        "p": "**7.2 Después de que entra a producción.** Cuando tu pedido entra a producción, tu pieza ya no se puede cancelar por cambio de opinión. Esto no limita tu derecho de revocación ni los demás derechos de esta cláusula."
      },
      {
        "p": "**7.3 Revocación (5 días hábiles).** Conforme al art. 56 de la Ley Federal de Protección al Consumidor, el contrato se perfecciona a los cinco días hábiles contados desde la entrega. Dentro de ese plazo puedes revocar tu consentimiento sin responsabilidad escribiendo a info@photopoema.com y te reembolsaremos el 100% del monto que pagaste (incluido el costo de entrega inicial, si aplicó). Los gastos de envío o traslado para devolver la pieza a la dirección en CDMX que te indiquemos corren por tu cuenta. La pieza deberá devolverse sin daños físicos (vidrio roto, marco golpeado, manchas o humedad) atribuibles a tu manejo o a un embalaje de regreso deficiente."
      },
      {
        "p": "**7.4 Pieza distinta de la que aprobaste, rota o con defecto nuestro.** Escríbenos a info@photopoema.com dentro de las 24 horas siguientes a recibirla, con fotos de la pieza y del empaque, para atenderte de inmediato. Si procede, la reponemos sin costo o te reembolsamos el 100 %. Guarda el empaque hasta resolver el caso. Después de ese plazo también te atendemos, conforme a los derechos que la ley te reconoce como consumidor. Si la pieza te la entregamos en persona, te invitamos a revisarla en ese momento."
      },
      {
        "p": "**7.5 Errores tuyos.** No reponemos por errores que aprobaste en la vista previa (ortografía, nombres, recorte, baja resolución advertida). Si lo reclamas, te mostramos la constancia de tu aprobación (casilla marcada, fecha y hora, y versión de los textos)."
      },
      {
        "p": "**7.6 Retraso.** Tu pedido debe estar listo para entregarse a más tardar 10 días hábiles después de que se acredite tu pago (el \"plazo de entrega\"). No cuentan los días en que esperamos algo de ti, por ejemplo que corrijas tu foto o confirmes tu dirección. Si pasan más de 5 días hábiles después del plazo de entrega (es decir, más de 15 días hábiles desde que se acreditó tu pago) y decides quedarte con tu pieza, puedes pedirnos por correo a info@photopoema.com el reembolso del 50 % del precio de la pieza que pagaste, sin incluir el costo de envío. Si pasan más de 10 días hábiles después del plazo de entrega (es decir, más de 20 desde tu pago) sin entregártela, puedes cancelar y te reembolsamos el 100 % de lo que pagaste, incluido el envío. Los retrasos de los talleres de impresión y enmarcado que participan en tu pedido cuentan como retrasos de photopoema para esta cláusula. Lo anterior no aplica si el retraso se debe a ti (dirección incorrecta, no recibes la pieza o pides cambiar la fecha de entrega)."
      },
      {
        "p": "**7.7 Reembolsos.** Se hacen al mismo medio de pago, máximo 20 días hábiles después de aprobarlos; el banco puede tardar más en reflejarlo. photopoema absorbe la comisión del procesador de pagos."
      },
      {
        "p": "**7.8 Derechos que la ley te da.** Lo anterior no limita los derechos que la Ley Federal de Protección al Consumidor te reconoce y que no pueden renunciarse."
      },
      {
        "p": "**7.9 Días hábiles.** Son los días de lunes a viernes, sin contar los días festivos oficiales."
      }
    ]
  },
  {
    "t": "8. Declaraciones y garantías del cliente; indemnidad",
    "b": [
      {
        "p": "**8.1 Declaras y garantizas que, respecto de cada fotografía y texto que subas:**"
      },
      {
        "letras": [
          "eres su autor o titular de los derechos, o cuentas con autorización suficiente del titular para reproducirla e imprimirla en la pieza;",
          "respecto de cualquier texto o poema que escribas, subas o elijas fuera de la biblioteca de photopoema, el texto es de tu autoría, es de dominio público o cuentas con autorización para que se imprima;",
          "cuentas con el consentimiento de las personas identificables que aparecen en ella para que sus imágenes se impriman y se envíen a un taller para producir tu pedido;",
          "si aparecen menores de edad, eres su madre, padre o tutor, o cuentas con autorización por escrito de quien ejerce la patria potestad o tutela, y el uso es solo para una pieza de regalo o conmemorativa y no los expone a riesgo ni contraviene su interés superior;",
          "el contenido no es ilícito, no vulnera derechos de autor, imagen, honor, intimidad ni datos personales de nadie, y no contiene material sexual o desnudo, violencia gráfica, discurso de odio, acoso, ni imágenes obtenidas sin consentimiento;",
          "no incluye datos sensibles de terceros, ni tuyos, salvo los que aparezcan inevitablemente en la imagen, y consientes su uso solo para producir tu pieza."
        ]
      },
      {
        "p": "**8.2 Revisión y rechazo.** Podemos revisar, rechazar, pausar, suspender o cancelar un pedido, sin responsabilidad para photopoema y con reembolso del precio pagado si aún no se ha enviado a producción (si la pieza ya se imprimió por una declaración falsa del cliente, el reembolso se limita al precio menos los costos de producción documentados), cuando tengamos indicios razonables de que el contenido incumple esta cláusula, a petición de una persona que aparezca en la imagen, de un titular de derechos o de una autoridad. Podemos conservar el contenido y los datos del pedido el tiempo necesario para atender el reclamo o cumplir una orden de autoridad."
      },
      {
        "p": "**8.2 bis Obras protegidas.** Si identificamos o sospechamos que un texto es una obra protegida sin autorización, podemos rechazar, pausar o cancelar el pedido, te informaremos y reembolsaremos conforme a la cláusula 8.2. Puedes enviarnos un reclamo o un permiso del titular a info@photopoema.com y lo atenderemos en un plazo de 5 días hábiles. photopoema revisa los pedidos con un control de calidad y contenido evidente antes de imprimir; esa revisión no garantiza la titularidad de los textos ni sustituye tu declaración."
      },
      {
        "p": "**8.3 Indemnidad.** Aceptas sacar en paz y a salvo e indemnizar a photopoema, a su titular y a los talleres que participen en tu pedido, frente a cualquier reclamación de terceros, sanción administrativa o condena judicial firme que derive directamente de: (i) la falsedad o incumplimiento de tus declaraciones en la cláusula 8.1; o (ii) el uso no autorizado de fotografías, textos o datos de terceros o menores de edad. Te avisaremos con prontitud de cualquier reclamación para que puedas asumir su defensa a tu costa."
      },
      {
        "p": "**8.4 Alcance.** La indemnidad no aplica a daños causados por culpa o dolo de photopoema o de sus proveedores, y no limita los derechos irrenunciables que la ley reconoce al consumidor."
      }
    ]
  },
  {
    "t": "9. Tus fotografías y textos: titularidad y licencia limitada",
    "b": [
      {
        "p": "Conservas todos los derechos sobre tus fotografías y sobre los textos que escribas o subas. photopoema no adquiere su titularidad. Al subirlos nos otorgas una licencia no exclusiva, gratuita y limitada para reproducirlos únicamente en el pedido que realizas y en los pasos necesarios de producción y entrega: impresión, enmarcado, revisión de calidad y reposición si el pedido llega dañado, incluido su envío a un taller aliado. No los usamos para publicidad, portafolio ni redes, no los publicamos, no los agregamos al catálogo y no los vendemos sin un permiso aparte, expreso y por escrito para ese caso concreto. La licencia termina cuando los suprimimos (90 días después de la entrega, salvo lo que la ley nos obligue a conservar; ver el Aviso de privacidad)."
      }
    ]
  },
  {
    "t": "10. Poemas y contenido de photopoema",
    "b": [
      {
        "ul": [
          "Los poemas y textos que photopoema ofrece pertenecen a sus autores o están en dominio público. Los compras para uso personal, impresos en tu pieza. No adquieres derechos para reproducirlos, revenderlos, publicarlos ni usarlos comercialmente.",
          "Respetamos los derechos morales de los autores, incluido su nombre cuando corresponda y la integridad del texto. El texto de un poema no se modifica sin permiso del autor.",
          "El sitio, la marca photopoema, los logotipos, el diseño y el software son de photopoema o de sus licenciantes. No puedes copiarlos ni usarlos sin permiso escrito.",
          "**Origen del poema.** Biblioteca de photopoema (dominio público o con autorización del autor): se imprime con crédito de autor, título y libro cuando corresponde, y no requiere declaración de derechos del cliente. Texto propio o de un tercero: requiere tu declaración (cláusula 8.1) y puede pasar por revisión manual antes de imprimir. No se imprimen obras con derechos vigentes sin autorización del titular."
        ]
      }
    ]
  },
  {
    "t": "11. Uso prohibido",
    "b": [
      {
        "p": "No puedes usar el sitio para actividades ilícitas, para subir contenido prohibido en 8.1(e), suplantar a otra persona, intentar acceder a datos o sistemas de otros, interferir con el funcionamiento del sitio, extraer datos de forma automatizada ni revender piezas como si fueran tuyas sin acuerdo escrito."
      }
    ]
  },
  {
    "t": "12. Privacidad",
    "b": [
      {
        "p": "Tratamos tus datos conforme al Aviso de privacidad, donde explicamos qué datos recibimos, con quién los compartimos (incluidos talleres, las personas de photopoema que entregan tu pedido, Stripe y proveedores de tecnología, algunos fuera de México), cuánto los conservamos (fotos originales y diseño de pedidos pagados: 90 días después de la entrega; evidencia del pedido sin la foto, 5 años bloqueada) y cómo ejercer tus derechos ARCO. Usamos tu nombre, dirección y teléfono solo para entregar tu pedido."
      }
    ]
  },
  {
    "t": "13. Responsabilidad",
    "b": [
      {
        "ul": [
          "photopoema responde por los defectos de fabricación y por el incumplimiento del pedido en los términos de la ley y de estos Términos.",
          "Sin perjuicio de lo previsto en la cláusula 7.6, no respondemos por retrasos o daños causados por casos fortuitos o fuerza mayor, huelgas, fallas de terceros fuera de nuestro control, ni por datos erróneos que tú proporciones.",
          "Salvo dolo, culpa grave o lo que resulte irrenunciable conforme a la Ley Federal de Protección al Consumidor (incluidas las devoluciones íntegras, reposiciones o bonificaciones legales por incumplimiento atribuible a photopoema), la responsabilidad patrimonial total de photopoema por daños indirectos derivados de un pedido se limitará al precio efectivamente pagado por el mismo."
        ]
      }
    ]
  },
  {
    "t": "14. Cambios a estos términos",
    "b": [
      {
        "p": "Podemos actualizar estos Términos. Los cambios aplican a pedidos hechos después de su publicación con fecha. Los pedidos ya confirmados se rigen por la versión vigente al confirmarse."
      }
    ]
  },
  {
    "t": "15. Ley aplicable y jurisdicción",
    "b": [
      {
        "p": "Estos Términos se rigen por las leyes de los Estados Unidos Mexicanos. Para dudas o quejas escríbenos primero a info@photopoema.com; buscaremos resolver en 10 días hábiles. Si no se resuelve, puedes acudir a la Procuraduría Federal del Consumidor. Para la interpretación y el cumplimiento, las partes se someten a los tribunales competentes de la Ciudad de México, sin perjuicio de los derechos del consumidor a acudir ante la autoridad que le corresponda por ley."
      }
    ]
  }
];
