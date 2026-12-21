# photopoema · landing "próximamente"

Landing de una página con captura de leads. Es independiente de la app de ventas (CHAT 1.0).

- Stack: Next.js 15 (App Router) en Vercel · Supabase (tabla `leads`) · Resend (correo de bienvenida).
- Sin base de datos conectada, el formulario funciona en **modo demostración**: valida, pero no guarda nada.

## Variables de entorno (solo en Vercel; nunca en el repo)
| Variable | Qué es |
|---|---|
| `SUPABASE_URL` | URL del proyecto photopoema-prod |
| `SUPABASE_SERVICE_ROLE_KEY` | Llave service_role (solo servidor) |
| `RESEND_API_KEY` | API key de Resend con permiso de envío |
| `UNSUBSCRIBE_SECRET` | Cadena aleatoria larga para firmar los enlaces de baja |
| `IP_SALT` | Cadena aleatoria para el hash de IP |
| `NEXT_PUBLIC_SITE_URL` | `https://photopoema.com` |
| `MAIL_FROM` | `photopoema <info@photopoema.com>` |
| `NEXT_PUBLIC_PROVEEDOR_NOMBRE` | Nombre completo del responsable (solo se ve en `/terminos` y `/privacidad`) |
| `NEXT_PUBLIC_DOMICILIO_CONSTANCIA` | Domicilio (solo se ve en `/terminos` y `/privacidad`) |
| `NEXT_PUBLIC_TELEFONO_ATENCION` | Teléfono de atención, 10 dígitos |
| `NEXT_PUBLIC_HORARIO_ATENCION` | Horario de atención |
| `CONTACTO_DESTINO` | Opcional: buzón que recibe el formulario de `/contacto` |

Sin los cuatro datos del proveedor, `/terminos` y `/privacidad` muestran "en revisión" en lugar del texto.
Las `NEXT_PUBLIC_*` se leen al construir: después de cambiarlas hay que volver a desplegar.

## Base de datos
Ejecuta `supabase/001_leads.sql` en el SQL Editor. RLS queda activado y sin políticas: nadie lee desde el cliente.

## Exportar leads a CSV
1. Supabase → SQL Editor → `select * from leads_export;` → **Download CSV**.
2. O bien: Table Editor → `leads` → **Export → CSV**.

Solo activos: `select * from leads_export where estado = 'activo';`
Por red: `select coalesce(utm_source, source) red, count(*) from leads group by 1 order by 2 desc;`

## Rutas
`/` landing · `/como-funciona` · `/garantia` · `/envios` · `/contacto` · `/terminos` · `/privacidad` aviso v1.1 · `/baja` confirmación · `POST /api/lead` · `GET|POST /api/baja?id=&t=`
