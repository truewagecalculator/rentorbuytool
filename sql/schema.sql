create extension if not exists pgcrypto;

create table if not exists cities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  state text,
  country text default 'US',
  lat double precision,
  lon double precision,
  created_at timestamptz default now()
);

create table if not exists city_metrics_monthly (
  id uuid primary key default gen_random_uuid(),
  city_id uuid references cities(id) on delete cascade,
  as_of date not null,

  rent_studio_min int,
  rent_studio_mid int,
  rent_studio_max int,
  rent_1br_min int,
  rent_1br_mid int,
  rent_1br_max int,
  rent_2br_min int,
  rent_2br_mid int,
  rent_2br_max int,
  rent_3br_min int,
  rent_3br_mid int,
  rent_3br_max int,

  home_value_min int,
  home_value_mid int,
  home_value_max int,

  prop_tax_rate_min numeric(6,4),
  prop_tax_rate_mid numeric(6,4),
  prop_tax_rate_max numeric(6,4),

  insurance_mo_min int,
  insurance_mo_mid int,
  insurance_mo_max int,

  utilities_mo_min int,
  utilities_mo_mid int,
  utilities_mo_max int,

  hoa_mo_min int,
  hoa_mo_mid int,
  hoa_mo_max int,
  hoa_likelihood numeric(4,3),

  sources jsonb default '{}'::jsonb,
  confidence text default 'medium',
  created_at timestamptz default now(),

  unique(city_id, as_of)
);

create table if not exists rate_anchors (
  id uuid primary key default gen_random_uuid(),
  as_of date not null unique,
  mortgage_30y_min numeric(6,3),
  mortgage_30y_mid numeric(6,3),
  mortgage_30y_max numeric(6,3),
  sources jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists scenarios (
  id uuid primary key default gen_random_uuid(),
  city_id uuid references cities(id) on delete set null,
  title text,
  inputs jsonb not null,
  results jsonb not null,
  is_public boolean default false,
  created_at timestamptz default now()
);

create index if not exists idx_scenarios_public on scenarios(is_public, created_at desc);
