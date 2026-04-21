create extension if not exists "pgcrypto";

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  short_description text not null,
  price_inr numeric(10, 2) not null check (price_inr >= 0),
  image text not null,
  category text not null check (category in ('Cashew', 'Almonds', 'Raisins')),
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.products (slug, name, description, short_description, price_inr, image, category, in_stock)
values
  (
    'premium-cashew',
    'Premium Cashew',
    'Our premium cashews are selected for size, taste, and freshness. Perfect for gifting and daily snacking.',
    'Whole, rich and crunchy handpicked cashews.',
    499,
    '/images/brand-kit.png',
    'Cashew',
    true
  ),
  (
    'royal-almonds',
    'Royal Almonds',
    'High-quality almonds packed with healthy fats and protein. Ideal for breakfast bowls and healthy snacking.',
    'Nutrient-rich almonds with natural crunch.',
    599,
    '/images/brand-kit.png',
    'Almonds',
    true
  ),
  (
    'golden-raisins',
    'Golden Raisins',
    'Carefully sourced raisins with rich sweetness and clean finish. Great for desserts, trail mix, and everyday use.',
    'Naturally sweet and soft dry raisins.',
    349,
    '/images/brand-kit.png',
    'Raisins',
    true
  )
on conflict (slug) do nothing;

alter table public.products enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
on public.products
for select
to anon
using (true);
