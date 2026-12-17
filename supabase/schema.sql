-- ============================================================================
-- ESQUEMA Y PERMISOS SUPABASE — GRANJA OVINA LA FLORA
-- Ejecuta este script en el SQL Editor de tu proyecto en Supabase.
-- ============================================================================

-- 1. Tabla de configuración general (fila única con id = 'principal')
create table if not exists public.config_granja (
  id text primary key default 'principal'
);

alter table public.config_granja
  add column if not exists hero_etiqueta text,
  add column if not exists hero_titulo text,
  add column if not exists hero_subtitulo text,
  add column if not exists hero_pie_foto text,
  add column if not exists hero_foto_url text,
  add column if not exists admin_nombre text,
  add column if not exists admin_cargo text,
  add column if not exists admin_cita text,
  add column if not exists admin_biografia text,
  add column if not exists admin_foto_url text,
  add column if not exists foto_url text,
  add column if not exists hospedaje_titulo text,
  add column if not exists hospedaje_subtitulo text,
  add column if not exists hospedaje_capacidad text,
  add column if not exists hospedaje_estancia text,
  add column if not exists hospedaje_desayuno text,
  add column if not exists hospedaje_foto_url text,
  add column if not exists ubicacion text,
  add column if not exists horario_visitas text,
  add column if not exists whatsapp_numero text,
  add column if not exists whatsapp_visible text,
  add column if not exists facebook_url text,
  add column if not exists tiktok_url text,
  add column if not exists youtube_url text,
  add column if not exists updated_at timestamptz default now();

-- 2. Tabla unificada de registros dinámicos (catalogo, productos, naturaleza, escuela)
create table if not exists public.items_granja (
  id uuid primary key default gen_random_uuid(),
  seccion text not null default 'catalogo',
  categoria text not null default '',
  titulo text not null default ''
);

alter table public.items_granja
  add column if not exists seccion text default 'catalogo',
  add column if not exists categoria text default '',
  add column if not exists titulo text default '',
  add column if not exists subtitulo text default '',
  add column if not exists estado text default 'Disponible',
  add column if not exists detalle text default '',
  add column if not exists precio_referencia text default '',
  add column if not exists descripcion text default '',
  add column if not exists foto_url text default '',
  add column if not exists video_url text default '',
  add column if not exists orden integer default 0,
  add column if not exists created_at timestamptz default now(),
  add column if not exists updated_at timestamptz default now();

-- 3. Permisos GRANT obligatorios para la API de Supabase (roles anon y authenticated)
grant usage on schema public to anon, authenticated;
grant select on table public.config_granja, public.items_granja to anon, authenticated;
grant insert, update, delete on table public.config_granja, public.items_granja to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

-- 4. Seguridad a nivel de filas (RLS): lectura pública, escritura solo usuario autenticado
alter table public.config_granja enable row level security;
alter table public.items_granja enable row level security;

drop policy if exists "Lectura pública config_granja" on public.config_granja;
create policy "Lectura pública config_granja"
  on public.config_granja for select
  to anon, authenticated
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
  to anon, authenticated
  using (true);

drop policy if exists "Admin gestiona items_granja" on public.items_granja;
create policy "Admin gestiona items_granja"
  on public.items_granja for all
  to authenticated
  using (true)
  with check (true);

-- 5. Bucket público de fotografías: granja-media
insert into storage.buckets (id, name, public)
values ('granja-media', 'granja-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Lectura pública granja-media" on storage.objects;
create policy "Lectura pública granja-media"
  on storage.objects for select
  to anon, authenticated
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
