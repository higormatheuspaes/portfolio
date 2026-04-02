-- Profile
create table profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text,
  avatar_url text,
  updated_at timestamptz default now()
);

-- Technologies (badges do hero)
create table technologies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon text,
  order_index integer default 0
);

-- Projects
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  url_github text,
  url_live text,
  featured boolean default false,
  order_index integer default 0,
  created_at timestamptz default now()
);

-- Formations
create table formations (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  institution text not null,
  year integer,
  certificate_url text,
  order_index integer default 0
);

-- Experiences
create table experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  period text not null,
  description text,
  order_index integer default 0
);

-- Services
create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  icon text,
  order_index integer default 0
);

-- Contact links
create table contact_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null,
  icon text,
  order_index integer default 0
);