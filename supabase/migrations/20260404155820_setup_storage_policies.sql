-- Política de leitura pública para os buckets
create policy "public can read projects"
  on storage.objects for select
  using (bucket_id = 'projects');

create policy "public can read certificates"
  on storage.objects for select
  using (bucket_id = 'certificates');

-- Política de escrita autenticada
create policy "authenticated can upload projects"
  on storage.objects for insert
  with check (bucket_id = 'projects' and auth.role() = 'authenticated');

create policy "authenticated can upload certificates"
  on storage.objects for insert
  with check (bucket_id = 'certificates' and auth.role() = 'authenticated');

create policy "authenticated can delete projects"
  on storage.objects for delete
  using (bucket_id = 'projects' and auth.role() = 'authenticated');

create policy "authenticated can delete certificates"
  on storage.objects for delete
  using (bucket_id = 'certificates' and auth.role() = 'authenticated');