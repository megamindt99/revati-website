-- Revati Art and Crafts: Supabase / PostgreSQL schema
-- Run in Supabase SQL editor, then create a PUBLIC storage bucket named "media".
-- The site accesses these tables server-side with the service-role key only.

create table if not exists categories (
  id text primary key,
  slug text unique not null,
  name text not null,
  name_mr text,
  description text not null default '',
  description_mr text,
  image text,
  "order" int not null default 0
);

create table if not exists products (
  id text primary key,
  slug text unique not null,
  code text unique not null,
  name text not null,
  name_mr text,
  category_id text references categories(id) on delete set null,
  short_description text not null default '',
  description text not null default '',
  images text[] not null default '{}',
  colours text[] not null default '{}',
  features text[] not null default '{}',
  material text not null default '',
  dimensions text,
  care text not null default '',
  short_description_mr text,
  description_mr text,
  features_mr text[],
  material_mr text,
  care_mr text,
  availability text not null default 'in_stock'
    check (availability in ('in_stock','made_to_order','out_of_stock')),
  featured boolean not null default false,
  tags text[] not null default '{}',
  price numeric,                -- reserved for future checkout
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on products(category_id);

-- Marathi (मराठी) content: also safe to run on a database created before these columns existed.
alter table categories add column if not exists description_mr text;
alter table products add column if not exists short_description_mr text;
alter table products add column if not exists description_mr text;
alter table products add column if not exists features_mr text[];
alter table products add column if not exists material_mr text;
alter table products add column if not exists care_mr text;

create table if not exists enquiries (
  id text primary key,
  type text not null,
  product_code text,
  product_name text,
  items jsonb,
  name text,
  phone text,
  city text,
  message text not null default '',
  source text not null default '',
  status text not null default 'new'
    check (status in ('new','contacted','converted','closed')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists gallery (
  id text primary key,
  src text not null,
  alt text not null default '',
  category text not null default 'designs',
  "order" int not null default 0
);

create table if not exists settings (
  id int primary key default 1,
  data jsonb not null
);

-- Lock everything down: only the service role (server) can read/write.
alter table categories enable row level security;
alter table products   enable row level security;
alter table enquiries  enable row level security;
alter table gallery    enable row level security;
alter table settings   enable row level security;

-- Future e-commerce tables (customers, orders, order_items, shipments) can be
-- added here; products.price is already reserved for checkout.
