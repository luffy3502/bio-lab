create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists units (
  id uuid primary key default gen_random_uuid(),
  city text not null,
  address text,
  image_url text,
  map_url text,
  whatsapp_url text,
  active boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists managers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  photo_url text,
  description text,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists lab_services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  icon text,
  active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists weekly_schedule (
  id uuid primary key default gen_random_uuid(),
  day_of_week text not null,
  professional_name text not null,
  specialty text not null,
  schedule_time text not null,
  photo_url text,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists doctors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  specialty text not null,
  photo_url text,
  bio text,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists specialties (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  description text,
  active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists exams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  description text,
  average_result_time text,
  icon text,
  active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists promotions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  valid_until text,
  button_label text,
  button_url text,
  active boolean not null default true
);

create table if not exists insurance_partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text,
  category text,
  image_url text,
  seo_title text,
  seo_description text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  category text,
  sort_order int not null default 0
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  comment text not null,
  photo_url text,
  stars int not null default 5,
  active boolean not null default true
);
