-- Imagens do carrossel de cada projeto. A capa continua em projects.image_url e abre o carrossel.
create table if not exists project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects (id) on delete cascade,
  url text not null,
  caption text,
  order_index integer not null default 0
);

create index if not exists project_images_project_id_idx on project_images (project_id);

alter table project_images enable row level security;

grant select on project_images to anon, authenticated;
grant insert, update, delete on project_images to authenticated;

drop policy if exists "public can read project_images" on project_images;
create policy "public can read project_images"
  on project_images for select using (true);

drop policy if exists "authenticated can all on project_images" on project_images;
create policy "authenticated can all on project_images"
  on project_images for all using (auth.role() = 'authenticated');

-- Legendas em inglês das imagens do Aceita.ai
insert into translations (pt, en) values
  ('Lista de orçamentos com status e taxa de aceite',
   'Quote list with status and acceptance rate'),
  ('Criação do orçamento com prévia ao lado',
   'Creating a quote with a live preview'),
  ('O cliente responde pelo celular, sem criar conta',
   'Clients answer on their phone, with no account'),
  ('Registro do aceite com data, IP e comprovante em PDF',
   'Acceptance record with date, IP and PDF receipt')
on conflict (pt_md5) do nothing;
