-- Habilita RLS em todas as tabelas
alter table profile enable row level security;
alter table technologies enable row level security;
alter table projects enable row level security;
alter table formations enable row level security;
alter table experiences enable row level security;
alter table services enable row level security;
alter table contact_links enable row level security;

-- Políticas de leitura pública (anon pode ler)
create policy "public can read profile"
  on profile for select using (true);

create policy "public can read technologies"
  on technologies for select using (true);

create policy "public can read projects"
  on projects for select using (true);

create policy "public can read formations"
  on formations for select using (true);

create policy "public can read experiences"
  on experiences for select using (true);

create policy "public can read services"
  on services for select using (true);

create policy "public can read contact_links"
  on contact_links for select using (true);

-- Políticas de escrita autenticada (admin pode tudo)
create policy "authenticated can all on profile"
  on profile for all using (auth.role() = 'authenticated');

create policy "authenticated can all on technologies"
  on technologies for all using (auth.role() = 'authenticated');

create policy "authenticated can all on projects"
  on projects for all using (auth.role() = 'authenticated');

create policy "authenticated can all on formations"
  on formations for all using (auth.role() = 'authenticated');

create policy "authenticated can all on experiences"
  on experiences for all using (auth.role() = 'authenticated');

create policy "authenticated can all on services"
  on services for all using (auth.role() = 'authenticated');

create policy "authenticated can all on contact_links"
  on contact_links for all using (auth.role() = 'authenticated');