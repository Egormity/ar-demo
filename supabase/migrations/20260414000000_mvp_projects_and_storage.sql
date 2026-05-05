-- AR MVP: projects table + RLS (anon read/insert) + Storage policies for public buckets
-- Run in Supabase SQL Editor or via supabase db push after linking.

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  image_url text,
  video_url text,
  mind_file_url text,
  name text
);

alter table public.projects enable row level security;

drop policy if exists "projects_anon_select" on public.projects;
create policy "projects_anon_select"
  on public.projects
  for select
  to anon, authenticated
  using (true);

drop policy if exists "projects_anon_insert" on public.projects;
create policy "projects_anon_insert"
  on public.projects
  for insert
  to anon, authenticated
  with check (true);

-- Storage: allow public read + anon upload for demo buckets (create buckets in Dashboard if missing)
drop policy if exists "storage_public_read_demo" on storage.objects;
create policy "storage_public_read_demo"
  on storage.objects
  for select
  to public
  using (bucket_id in ('images', 'videos', 'mind'));

drop policy if exists "storage_anon_upload_demo" on storage.objects;
create policy "storage_anon_upload_demo"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id in ('images', 'videos', 'mind'));
