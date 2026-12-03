-- photopoema · landing "próximamente" · tabla de leads
-- Ejecutar en el SQL Editor del proyecto Supabase photopoema-prod.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  nombre           text not null check (char_length(nombre) between 2 and 80),
  email            text not null check (email = lower(email) and char_length(email) <= 160),
  whatsapp         text check (whatsapp is null or whatsapp ~ '^\+52[0-9]{10}$'),
  consent_at       timestamptz not null,
  consent_version  text not null,
  marketing_opt_in boolean not null default false,
  source           text,
  utm_source       text,
  utm_medium       text,
  utm_campaign     text,
  utm_content      text,
  utm_term         text,
  referrer         text,
  page             text,
  ip_hash          text,
  user_agent       text,
  estado           text not null default 'activo' check (estado in ('activo','baja')),
  unsubscribed_at  timestamptz,
  welcome_sent_at  timestamptz,
  constraint leads_email_unique unique (email)
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_ip_hash_idx on public.leads (ip_hash, created_at desc);

-- RLS activado y SIN políticas: anon y authenticated no pueden leer ni escribir.
-- Solo la service_role (servidor de Vercel) accede, porque ignora RLS.
alter table public.leads enable row level security;
alter table public.leads force row level security;
revoke all on public.leads from anon, authenticated;
grant select, insert, update, delete on public.leads to service_role;

-- Vista para exportar (CSV desde Table Editor o SQL Editor → Download CSV)
create or replace view public.leads_export
with (security_invoker = true) as
select created_at, nombre, email, whatsapp, estado, marketing_opt_in,
       source, utm_source, utm_medium, utm_campaign, utm_content, referrer, page,
       consent_at, consent_version, unsubscribed_at
from public.leads
order by created_at desc;
revoke all on public.leads_export from anon, authenticated;
grant select on public.leads_export to service_role;
