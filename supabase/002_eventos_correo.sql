-- 002 · Eventos de correo (webhook de Resend) · 3-dic-2026
-- Agrega estados 'rebotado' y 'queja', columnas de entrega y documenta welcome_sent_at.

alter table public.leads drop constraint if exists leads_estado_check;
alter table public.leads add constraint leads_estado_check
  check (estado in ('activo','baja','rebotado','queja'));

alter table public.leads
  add column if not exists welcome_email_id      text,
  add column if not exists welcome_delivered_at  timestamptz,
  add column if not exists bounced_at            timestamptz,
  add column if not exists complained_at         timestamptz,
  add column if not exists last_mail_event       text,
  add column if not exists last_mail_event_at    timestamptz;

create index if not exists leads_welcome_email_id_idx on public.leads (welcome_email_id);

comment on column public.leads.welcome_sent_at is
  'Hora en que Resend ACEPTÓ el correo de bienvenida (API 200). NO significa entregado: ver welcome_delivered_at, bounced_at y estado.';
comment on column public.leads.welcome_delivered_at is
  'Hora del evento email.delivered de Resend (webhook): el servidor del destinatario lo aceptó.';
comment on column public.leads.estado is
  'activo = cuenta como lead · baja = se dio de baja · rebotado = el correo no existe o rebota (no cuenta) · queja = lo marcó como spam (no cuenta, no volver a escribir).';

-- Vista de exportación con las columnas nuevas (al final, para no romper la vista)
create or replace view public.leads_export
with (security_invoker = true) as
select created_at, nombre, email, whatsapp, estado, marketing_opt_in,
       source, utm_source, utm_medium, utm_campaign, utm_content, referrer, page,
       consent_at, consent_version, unsubscribed_at,
       welcome_sent_at, welcome_delivered_at, bounced_at, complained_at
from public.leads
order by created_at desc;
revoke all on public.leads_export from anon, authenticated;
grant select on public.leads_export to service_role;

-- Conteo oficial de leads (solo activos)
create or replace view public.leads_resumen
with (security_invoker = true) as
select count(*) filter (where estado = 'activo')   as activos,
       count(*) filter (where estado = 'baja')     as bajas,
       count(*) filter (where estado = 'rebotado') as rebotados,
       count(*) filter (where estado = 'queja')    as quejas,
       count(*)                                    as total
from public.leads;
revoke all on public.leads_resumen from anon, authenticated;
grant select on public.leads_resumen to service_role;

-- Backfill: rebote ya confirmado en Resend el 3-dic 18:07
update public.leads
   set estado = 'rebotado', bounced_at = '2026-12-04 00:07:12+00',
       last_mail_event = 'email.bounced', last_mail_event_at = '2026-12-04 00:07:12+00'
 where email = 'vlalcidds0@gmail.com' and estado = 'activo';
