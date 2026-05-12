-- ============================================================
-- Zealand Chemicals & Tradings Ltd — Supabase Schema
-- Run this in your Supabase SQL Editor at supabase.com
-- ============================================================

-- Products table
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  category text not null check (category in ('cleaning', 'pool', 'packaging')),
  description text,
  img text default '/images/prod-spray-bottle.jpg',
  price_note text default 'Contact Supplier',
  display_order int default 0,
  active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Categories table
create table if not exists categories (
  id text primary key,
  name text not null,
  slug text not null unique,
  description text,
  img text,
  active boolean default true
);

-- Site content key-value store
create table if not exists site_content (
  id uuid default gen_random_uuid() primary key,
  key text not null unique,
  value text,
  updated_at timestamptz default now()
);

-- Contact info
create table if not exists contact_info (
  id uuid default gen_random_uuid() primary key,
  key text not null unique,
  value text
);

-- Enable Row Level Security
alter table products enable row level security;
alter table categories enable row level security;
alter table site_content enable row level security;
alter table contact_info enable row level security;

-- Public read access
create policy "Public read products" on products for select using (true);
create policy "Public read categories" on categories for select using (true);
create policy "Public read site_content" on site_content for select using (true);
create policy "Public read contact_info" on contact_info for select using (true);

-- Service role write access (used by admin panel server actions)
create policy "Service write products" on products for all using (auth.role() = 'service_role');
create policy "Service write categories" on categories for all using (auth.role() = 'service_role');
create policy "Service write site_content" on site_content for all using (auth.role() = 'service_role');
create policy "Service write contact_info" on contact_info for all using (auth.role() = 'service_role');

-- Seed: Categories
insert into categories (id, name, slug, description, img, active) values
  ('cleaning', 'Cleaning Chemicals', 'cleaning-chemicals', 'Domestic and commercial cleaning chemicals manufactured in New Zealand and overseas.', '/images/banner-cleaning.jpg', true),
  ('pool', 'Pool Chemicals', 'pool-chemicals', 'All types of swimming pool cleaning products including chlorine and algaecides.', '/images/banner-pool.jpg', true),
  ('packaging', 'Packaging Solutions', 'packaging', 'Packaging solutions for restaurants, takeaways, retailers and butcheries.', '/images/banner-packaging.jpg', true)
on conflict (id) do nothing;

-- Seed: Products
insert into products (name, category, description, img, price_note, display_order) values
  ('Moss and Mould Remover', 'cleaning', 'Effective removal of moss and mould from surfaces.', '/images/prod-mould.jpg', 'Contact Supplier', 1),
  ('Spray & Wipe', 'cleaning', 'Multi-purpose spray and wipe cleaner for all surfaces.', '/images/prod-disinfectant.jpg', 'Contact Supplier', 2),
  ('Odour Removers', 'cleaning', 'Neutralises and eliminates unpleasant odours.', '/images/prod-airfresh.jpg', 'Contact Supplier', 3),
  ('ZWIPE (Perfumed)', 'cleaning', 'Perfumed cleaning wipes for everyday use.', '/images/prod-wipes.jpg', 'Contact Supplier', 4),
  ('Formula T35 – Vehicle & Machinery Cleaner', 'cleaning', 'Heavy-duty cleaner for vehicles and machinery.', '/images/prod-vehicle.jpg', 'Contact Supplier', 5),
  ('Mystic – Reodorant Spray', 'cleaning', 'Pleasant reodorant spray for fresh environments.', '/images/prod-spray-bottle.jpg', 'Contact Supplier', 6),
  ('Lime Dishwashing Detergent', 'cleaning', 'Lime-scented dishwashing detergent.', '/images/prod-dishwash.jpg', 'Contact Supplier', 7),
  ('Pine Disinfectant', 'cleaning', 'Pine-scented disinfectant for floors and surfaces.', '/images/prod-pine2.jpg', 'Contact Supplier', 8),
  ('StarBright – Automatic Dishwasher Powder', 'cleaning', 'Automatic dishwasher powder for sparkling results.', '/images/prod-laundry.jpg', 'Contact Supplier', 9),
  ('SUPACLEAN', 'cleaning', 'Powerful all-purpose cleaner.', '/images/prod-disinfectant.jpg', 'Contact Supplier', 10),
  ('Chlorine', 'cleaning', 'Chlorine for disinfection and sanitisation.', '/images/prod-pool-chem.jpg', 'Contact Supplier', 11),
  ('Dishwasher Detergent', 'cleaning', 'Dishwasher detergent for commercial use.', '/images/prod-dishwash.jpg', 'Contact Supplier', 12),
  ('Lemon Grit Hand Cleaner', 'cleaning', 'Heavy-duty grit hand cleaner with lemon scent.', '/images/prod-gloves.jpg', 'Contact Supplier', 13),
  ('Ever-Shine Automatic Dishwasher Powder', 'cleaning', 'Premium automatic dishwasher powder.', '/images/prod-laundry.jpg', 'Contact Supplier', 14),
  ('Flowing Hand Soap', 'cleaning', 'Liquid hand soap for everyday handwashing.', '/images/prod-handsoap.jpg', 'Contact Supplier', 15),
  ('Liquid Chlorine', 'pool', 'Liquid chlorine for effective pool sanitisation.', '/images/prod-pool-chem.jpg', 'Contact Supplier', 1),
  ('SkyBlue Algaecide', 'pool', 'Prevents and eliminates algae growth in pools.', '/images/prod-pool-clear.jpg', 'Contact Supplier', 2),
  ('Pool Flok', 'pool', 'Flocculant to clear cloudy pool water.', '/images/prod-pool.jpg', 'Contact Supplier', 3),
  ('Pool – Chlor', 'pool', 'Granular chlorine for pool water treatment.', '/images/prod-pool-chem.jpg', 'Contact Supplier', 4),
  ('PoolStar Chlortabs', 'pool', 'Slow-dissolving chlorine tablets for pools.', '/images/prod-chlorine2.jpg', 'Contact Supplier', 5),
  ('Handitabs', 'pool', 'Convenient chlorine tablets for regular dosing.', '/images/prod-chlorine2.jpg', 'Contact Supplier', 6),
  ('Trichlo – TABS', 'pool', 'Trichloro tablets for long-lasting pool sanitation.', '/images/prod-pool-chem.jpg', 'Contact Supplier', 7),
  ('Chlotablets', 'pool', 'Chlorine tablets for pool water maintenance.', '/images/prod-pool-clear.jpg', 'Contact Supplier', 8),
  ('Handichlor', 'pool', 'Granular chlorine for easy pool treatment.', '/images/prod-pool-chem.jpg', 'Contact Supplier', 9),
  ('PoolStar Hichlor', 'pool', 'High-strength chlorine for pools.', '/images/prod-pool.jpg', 'Contact Supplier', 10),
  ('Chips / Wedges Cups', 'packaging', 'Disposable cups for chips and wedges.', '/images/prod-packaging.jpg', 'Contact Supplier', 1),
  ('Foam Food Boxes', 'packaging', 'Lightweight foam food boxes for takeaways.', '/images/prod-packaging.jpg', 'Contact Supplier', 2),
  ('Vinyl Gloves', 'packaging', 'Disposable vinyl gloves for food handling.', '/images/prod-gloves.jpg', 'Contact Supplier', 3),
  ('Singlet Bags', 'packaging', 'HDPE singlet carry bags for retail use.', '/images/prod-packaging.jpg', 'Contact Supplier', 4)
on conflict do nothing;

-- Seed: Site content
insert into site_content (key, value) values
  ('hero_title', 'Cleaning Chemicals'),
  ('hero_subtitle', 'We supply all type of domestic and commercial cleaning chemicals. Importers and Distributors.'),
  ('welcome_text', 'Zealand Chemicals & Tradings Limited is selling all types of cleaning chemicals which is manufactured in New Zealand and overseas.')
on conflict (key) do update set value = excluded.value;

-- Seed: Contact info
insert into contact_info (key, value) values
  ('director', 'Mohanan Morganan'),
  ('city', 'Manukau City, Auckland'),
  ('ph1', '09 279 0415'),
  ('ph2', '09 277 5606'),
  ('mob', '0211871456'),
  ('email', 'zealchem@gmail.com')
on conflict (key) do update set value = excluded.value;
