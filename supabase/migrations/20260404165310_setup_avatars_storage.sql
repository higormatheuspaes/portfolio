create policy "public can read avatars"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "authenticated can upload avatars"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.role() = 'authenticated');

create policy "authenticated can delete avatars"
  on storage.objects for delete
  using (bucket_id = 'avatars' and auth.role() = 'authenticated');