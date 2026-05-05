-- Fix Storage RLS: upsert (POST + x-upsert) needs UPDATE, not only INSERT.
-- Also use TO public so anon JWT always matches (project-dependent quirks).

drop policy if exists "storage_anon_upload_demo" on storage.objects;

create policy "storage_anon_upload_demo"
  on storage.objects
  for insert
  to public
  with check (bucket_id in ('images', 'videos', 'mind'));

drop policy if exists "storage_anon_update_demo" on storage.objects;
create policy "storage_anon_update_demo"
  on storage.objects
  for update
  to public
  using (bucket_id in ('images', 'videos', 'mind'))
  with check (bucket_id in ('images', 'videos', 'mind'));
