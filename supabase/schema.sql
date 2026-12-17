-- ============================================================================
-- ESQUEMA SUPABASE — GRANJA OVINA LA FLORA
-- Ejecuta este script en el SQL Editor de tu proyecto en Supabase.
-- ============================================================================

-- 1. Tabla de configuración general (fila única con id = 'principal')
create table if not exists public.config_granja (
  id text primary key default 'principal',
  hero_etiqueta text,
  hero_titulo text,
  hero_subtitulo text,
  hero_pie_foto text,
  hero_foto_url text,
  admin_nombre text,
  admin_cargo text,
  admin_cita text,
  admin_biografia text,
  admin_foto_url text,
  foto_url text,
  hospedaje_titulo text,
  hospedaje_subtitulo text,
  hospedaje_capacidad text,
  hospedaje_estancia text,
  hospedaje_desayuno text,
  hospedaje_foto_url text,
  ubicacion text,
  horario_visitas text,
  whatsapp_numero text,
  whatsapp_visible text,
  facebook_url text,
  tiktok_url text,
  youtube_url text,
  updated_at timestamptz default now()
);

-- 2. Tabla unificada de registros dinámicos (catalogo, productos, naturaleza, escuela)
create table if not exists public.items_granja (
  id uuid primary key default gen_random_uuid(),
  seccion text not null check (seccion in ('catalogo', 'productos', 'naturaleza', 'escuela')),
  categoria text not null default '',
  titulo text not null,
  subtitulo text default '',
  estado text default 'Disponible',
  detalle text default '',
  precio_referencia text default '',
  descripcion text default '',
  foto_url text default '',
  video_url text default '',
  orden integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_items_granja_seccion on public.items_granja (seccion, orden, created_at desc);

-- 3. Seguridad a nivel de filas (RLS): lectura pública, escritura solo autenticados
alter table public.config_granja enable row level security;
alter table public.items_granja enable row level security;

drop policy if exists "Lectura pública config_granja" on public.config_granja;
create policy "Lectura pública config_granja"
  on public.config_granja for select
  using (true);

drop policy if exists "Admin gestiona config_granja" on public.config_granja;
create policy "Admin gestiona config_granja"
  on public.config_granja for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Lectura pública items_granja" on public.items_granja;
create policy "Lectura pública items_granja"
  on public.items_granja for select
  using (true);

drop policy if exists "Admin gestiona items_granja" on public.items_granja;
create policy "Admin gestiona items_granja"
  on public.items_granja for all
  to authenticated
  using (true)
  with check (true);

-- 4. Bucket público de fotografías: granja-media
insert into storage.buckets (id, name, public)
values ('granja-media', 'granja-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Lectura pública granja-media" on storage.objects;
create policy "Lectura pública granja-media"
  on storage.objects for select
  using (bucket_id = 'granja-media');

drop policy if exists "Admin sube a granja-media" on storage.objects;
create policy "Admin sube a granja-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'granja-media');

drop policy if exists "Admin actualiza granja-media" on storage.objects;
create policy "Admin actualiza granja-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'granja-media');

drop policy if exists "Admin elimina de granja-media" on storage.objects;
create policy "Admin elimina de granja-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'granja-media');
