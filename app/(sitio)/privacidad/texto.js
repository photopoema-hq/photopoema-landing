// Texto final de A-027 (21-dic-2026). Datos del proveedor: {{VARIABLE}}, se sustituyen al mostrar (ver ../Texto.js).
// Aviso v1.1. Las secciones 8 a 10 vienen del aviso v1.0 (el v1.1 no las trae).
export const TITULO = "Aviso de privacidad de photopoema";
export const VERSION = "Versión 1.1 · Última actualización: 21 de diciembre de 2026";

export const SECCIONES = [
  {
    "t": "1. Quién es el responsable",
    "b": [
      {
        "p": "{{RESPONSABLE}}, que opera photopoema, es responsable del tratamiento de tus datos personales. Domicilio: {{DOMICILIO_CONSTANCIA}}. Contacto: info@photopoema.com y {{TELEFONO_ATENCION}} (llamadas y WhatsApp; {{HORARIO_ATENCION}})."
      }
    ]
  },
  {
    "t": "2. Para qué usamos tus datos",
    "b": [
      {
        "p": "**Para tu pedido (necesarias):** crear tu pieza con tu foto y tu texto, imprimirla y enmarcarla, cobrar, entregarla, facturarla si la solicitas, y atender garantías, revocaciones y dudas. **Para avisarte del lanzamiento y de photopoema (si lo aceptaste):** enviarte mensajes por correo o WhatsApp; puedes pedir la baja respondiendo NO o con el enlace de baja, y la baja se respeta. **Mejorar el sitio:** estadísticas del uso del sitio, de forma agregada."
      }
    ]
  },
  {
    "t": "3. Qué datos tratamos",
    "b": [
      {
        "p": "Nombre, correo, teléfono o WhatsApp, dirección de entrega y referencias para llegar, datos de facturación si los das, las fotografías y textos que subes, y datos técnicos del uso del sitio. **Tu foto puede mostrar datos sensibles** (por ejemplo, de salud o de creencias, o de menores de edad). Los usamos solo para producir y entregar tu pedido, y los tratamos con tu consentimiento expreso por medio de la casilla de la foto. No pedimos datos de tarjeta: el pago lo procesa Stripe."
      }
    ]
  },
  {
    "t": "4. Con quién los compartimos y por qué",
    "b": [
      {
        "p": "**Personas y empresas que tratan datos por cuenta de photopoema (encargados).** Solo usan tus datos para lo que photopoema les pide y están obligadas a guardar confidencialidad."
      },
      {
        "tabla": {
          "cab": [
            "Quién",
            "Qué recibe",
            "Para qué"
          ],
          "filas": [
            [
              "Taller de impresión",
              "Tu foto y tu texto (sin tu nombre cuando es posible)",
              "Imprimir tu pieza"
            ],
            [
              "Taller de enmarcado",
              "La pieza impresa",
              "Enmarcar con vidrio"
            ],
            [
              "Personas de photopoema que entregan",
              "Nombre, teléfono, dirección y referencias, solo del pedido que van a entregar",
              "Entregar en persona"
            ],
            [
              "Proveedores de tecnología (hospedaje y base de datos, envío de correos y estadísticas del sitio)",
              "Los datos del sitio y de tu pedido",
              "Guardar y mostrar el sitio, y enviar correos"
            ]
          ]
        }
      },
      {
        "p": "**Transferencias necesarias para completar tu pedido.** Te las informamos aquí; no se usan para otra cosa."
      },
      {
        "tabla": {
          "cab": [
            "Quién",
            "Qué recibe",
            "Para qué"
          ],
          "filas": [
            [
              "Stripe (procesador de pago)",
              "Los datos de pago y de contacto necesarios",
              "Cobrar y reembolsar"
            ],
            [
              "Paquetería, si enviamos por paquetería",
              "Nombre, teléfono y dirección",
              "Enviar el pedido"
            ]
          ]
        }
      },
      {
        "p": "No vendemos tus datos. No usamos tus fotos ni tus textos para publicidad, portafolio ni redes. Algunos proveedores pueden estar fuera de México."
      }
    ]
  },
  {
    "t": "5. Cuánto tiempo los conservamos",
    "b": [
      {
        "ul": [
          "**Fotos originales y diseño de pedidos pagados:** 90 días desde la entrega; se borran el día 91.",
          "**Evidencia del pedido** (aceptación de casillas, fecha y hora, IP, versión de Términos y Aviso, y prueba de entrega, **sin tu foto**): 5 años, bloqueada. Bloqueada quiere decir que solo se usa para defender un reclamo o cumplir una obligación legal y luego se borra.",
          "**Datos de ruta y de entrega:** se borran dentro de las 24 horas siguientes a la entrega.",
          "**Datos de facturación y de la operación:** el tiempo que exijan las leyes fiscales.",
          "**Lista de espera sin compra:** 12 meses desde tu registro o hasta que pidas la baja, lo que ocurra primero.",
          "**Carritos sin pago:** 15 días."
        ]
      }
    ]
  },
  {
    "t": "6. Tus derechos",
    "b": [
      {
        "p": "Puedes acceder, rectificar, cancelar u oponerte (derechos ARCO), revocar tu consentimiento y limitar el uso de tus datos escribiendo a info@photopoema.com con tu nombre, cómo contactarte y qué quieres hacer. Te respondemos y atendemos tu solicitud dentro de los plazos que marca la ley. Si no estás de acuerdo con la respuesta, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno, que es hoy la autoridad en la materia por la nueva ley."
      },
      {
        "h3": "6 bis. Prueba de entrega"
      },
      {
        "p": "Cuando entregamos en persona, guardamos como prueba tu firma en la hoja de entrega o una foto de la pieza entregada, durante 5 años, bloqueados. No fotografiamos tu domicilio ni a las personas."
      }
    ]
  },
  {
    "t": "7. Cambios a este aviso",
    "b": [
      {
        "p": "Publicaremos los cambios en photopoema.com/privacidad con fecha y versión. Versión: 1.1. Fecha: 21 de diciembre de 2026."
      }
    ]
  },
  {
    "t": "8. Cómo darte de baja",
    "b": [
      {
        "p": "Cada correo trae un enlace para darte de baja en un clic. También puedes escribirnos a info@photopoema.com."
      }
    ]
  },
  {
    "t": "9. Cómo protegemos tus datos",
    "b": [
      {
        "p": "La comunicación con el sitio viaja cifrada (HTTPS). La base de datos no es de lectura pública: solo el servidor del sitio puede escribir en ella, y el acceso interno está restringido al responsable."
      }
    ]
  },
  {
    "t": "10. Cookies",
    "b": [
      {
        "p": "Esta página no usa cookies de publicidad ni de rastreo."
      }
    ]
  }
];
