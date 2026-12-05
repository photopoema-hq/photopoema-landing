-- 004 · Invitación A-018 por correo (lista en BD, nunca en el repo). Solo service_role.
create table if not exists public.invitaciones (
  id bigint generated always as identity primary key,
  orden int not null,
  email text not null unique,
  es_prueba boolean not null default false,
  estado text not null default 'pendiente'
    check (estado in ('pendiente','aprobado','enviando','enviado','omitido_lead','error','rebotado','queja','baja')),
  email_id text unique,
  enviado_at timestamptz,
  entregado_at timestamptz,
  rebotado_at timestamptz,
  queja_at timestamptz,
  error text,
  creado_at timestamptz not null default now()
);
alter table public.invitaciones enable row level security;
revoke all on public.invitaciones from anon, authenticated;
grant select, insert, update on public.invitaciones to service_role;
