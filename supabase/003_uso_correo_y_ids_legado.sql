-- 003 · 4-dic-2026 · CHAT 1.1
-- (a) Backfill del id del correo de bienvenida de los 2 leads anteriores al webhook,
--     para que el webhook los cruce por id y se pueda quitar el cruce por dirección.
-- (c) Bitácora mínima de eventos de Resend (sin datos personales) para medir el uso diario
--     de toda la cuenta (landing + tienda), con el día en UTC como lo cuenta Resend.

update public.leads set welcome_email_id = '01a23e3d-65c0-74fb-a43a-4dfee37b8869'
 where email = 'nahalmaktub@gmail.com' and welcome_email_id is null;
update public.leads set welcome_email_id = '01a23e40-68c8-78b3-9e75-66ab8ecda904'
 where email = 'vlalcides0@gmail.com' and welcome_email_id is null;

create table if not exists public.correo_eventos (
  email_id    text        not null,
  tipo        text        not null,          -- email.delivered | email.bounced | email.complained
  remitente   text,                          -- dirección "from" (no es dato personal)
  evento_at   timestamptz not null,
  recibido_at timestamptz not null default now(),
  primary key (email_id, tipo)               -- idempotente ante reintentos de Svix
);
comment on table public.correo_eventos is
  'Eventos de Resend de TODA la cuenta (landing y tienda). Sin destinatario ni asunto. Un correo enviado = un email_id distinto.';

alter table public.correo_eventos enable row level security;
revoke all on public.correo_eventos from anon, authenticated;
grant select, insert on public.correo_eventos to service_role;

create or replace view public.correo_uso_diario with (security_invoker = true) as
select (evento_at at time zone 'UTC')::date as dia_utc,
       count(distinct email_id)                                        as envios,
       count(distinct email_id) filter (where tipo = 'email.bounced')  as rebotes,
       count(distinct email_id) filter (where tipo = 'email.complained') as quejas
  from public.correo_eventos
 where tipo in ('email.delivered','email.bounced','email.complained')
 group by 1;
revoke all on public.correo_uso_diario from anon, authenticated;
grant select on public.correo_uso_diario to service_role;
