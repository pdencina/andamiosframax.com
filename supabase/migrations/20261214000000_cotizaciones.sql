-- Cotizaciones recibidas desde el formulario del sitio web de Andamios Framax.
create table if not exists public.cotizaciones (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (char_length(nombre) between 2 and 80),
  empresa text check (char_length(empresa) <= 120),
  telefono text not null check (char_length(telefono) <= 25),
  email text not null check (char_length(email) <= 120),
  servicio text not null,
  comuna text check (char_length(comuna) <= 80),
  mensaje text check (char_length(mensaje) <= 2000),
  correo_enviado boolean,
  correo_detalle text,
  ip text,
  user_agent text
);

create index if not exists cotizaciones_created_at_idx on public.cotizaciones (created_at desc);

-- Solo el servidor (service role) lee y escribe. Sin políticas = sin acceso público.
alter table public.cotizaciones enable row level security;
