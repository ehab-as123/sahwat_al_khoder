-- 1) Create these tables in Supabase SQL Editor.
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  description text not null,
  area text,
  contact text,
  image text,
  services jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.places (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text not null,
  image text,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text not null,
  image text,
  body jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.businesses enable row level security;
alter table public.places enable row level security;
alter table public.articles enable row level security;

-- Public website may read published rows.
create policy "Public can read businesses" on public.businesses for select using (true);
create policy "Public can read places" on public.places for select using (true);
create policy "Public can read articles" on public.articles for select using (true);

-- IMPORTANT: replace YOUR_ADMIN_USER_UUID with the UUID of the account you create in
-- Supabase Authentication > Users. These policies restrict all writes to that one account.
create policy "Only site admin manages businesses" on public.businesses
  for all to authenticated using (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid)
  with check (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);
create policy "Only site admin manages places" on public.places
  for all to authenticated using (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid)
  with check (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);
create policy "Only site admin manages articles" on public.articles
  for all to authenticated using (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid)
  with check (auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);

-- 2) Storage: create a PUBLIC bucket named town-images in Storage.
-- Public visibility enables images to show on the public website.
-- Replace YOUR_ADMIN_USER_UUID in the policies below as well.
create policy "Public can view town images" on storage.objects
  for select using (bucket_id = 'town-images');
create policy "Admin uploads town images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'town-images' and auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);
create policy "Admin updates town images" on storage.objects
  for update to authenticated
  using (bucket_id = 'town-images' and auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid)
  with check (bucket_id = 'town-images' and auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);
create policy "Admin deletes town images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'town-images' and auth.uid() = 'YOUR_ADMIN_USER_UUID'::uuid);
