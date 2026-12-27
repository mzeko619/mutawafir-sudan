-- MUTAWAFIR (مُتَوَفِّر) — Sudan Local Services Discovery Platform
-- Production-ready Supabase PostgreSQL schema with Row Level Security (RLS)

create extension if not exists "pgcrypto";

-- 1. Roles enum
create type user_role as enum ('user', 'owner', 'admin');
create type availability_status as enum (
  'verified_available',
  'unconfirmed_open',
  'temp_unavailable',
  'closed',
  'needs_update'
);
create type report_type as enum (
  'available',
  'unavailable',
  'temp_closed',
  'wrong_info'
);
create type listing_status as enum ('pending', 'approved', 'rejected');

-- 2. User Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  city_id text,
  neighborhood_id text,
  role user_role not null default 'user',
  preferred_lang text not null default 'ar' check (preferred_lang in ('ar', 'en')),
  created_at timestamptz not null default now()
);

-- 3. Cities & Neighborhoods
create table if not exists public.cities (
  id text primary key,
  name_ar text not null,
  name_en text not null,
  state_ar text not null,
  state_en text not null,
  lat double precision not null,
  lng double precision not null,
  is_active boolean not null default true
);

create table if not exists public.neighborhoods (
  id text primary key,
  city_id text not null references public.cities(id) on delete cascade,
  name_ar text not null,
  name_en text not null,
  lat double precision not null,
  lng double precision not null
);

-- 4. Categories
create table if not exists public.categories (
  id text primary key,
  name_ar text not null,
  name_en text not null,
  icon text not null,
  accent_color text not null,
  subcategories jsonb not null default '[]'::jsonb,
  sort_order int not null default 0
);

-- 5. Businesses
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  name_ar text not null,
  name_en text not null,
  category_id text not null references public.categories(id),
  subcategory_ar text not null,
  subcategory_en text not null,
  city_id text not null references public.cities(id),
  neighborhood_id text references public.neighborhoods(id),
  address_ar text not null,
  address_en text not null,
  lat double precision not null,
  lng double precision not null,
  phone text,
  whatsapp text,
  working_hours_ar text not null,
  working_hours_en text not null,
  is_open_now boolean not null default true,
  is_emergency boolean not null default false,
  is_featured boolean not null default false,
  is_official_verified boolean not null default false,
  listing_status listing_status not null default 'pending',
  price_level smallint check (price_level between 1 and 3),
  price_note_ar text,
  price_note_en text,
  description_ar text,
  description_en text,
  services jsonb not null default '[]'::jsonb,
  photos text[] not null default '{}',
  availability_status availability_status not null default 'unconfirmed_open',
  last_verified_at timestamptz not null default now(),
  verification_source text not null default 'community' check (verification_source in ('community', 'owner', 'admin')),
  confirmations_count int not null default 0,
  rating_avg numeric(2,1) not null default 0.0,
  reviews_count int not null default 0,
  views_count int not null default 0,
  is_demo_data boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Availability Reports (Crowd + Owner Verification)
create table if not exists public.availability_reports (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  report_type report_type not null,
  note text,
  is_suspicious boolean not null default false,
  created_at timestamptz not null default now()
);

-- 7. Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  author_name text not null,
  rating smallint not null check (rating between 1 and 5),
  comment text not null,
  owner_reply text,
  owner_replied_at timestamptz,
  created_at timestamptz not null default now()
);

-- 8. Favorites
create table if not exists public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  business_id uuid not null references public.businesses(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, business_id)
);

-- 9. Business Verifications
create table if not exists public.business_verifications (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  requested_by uuid references public.profiles(id) on delete set null,
  document_note text,
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected')),
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- 10. Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title_ar text not null,
  title_en text not null,
  body_ar text,
  body_en text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.cities enable row level security;
alter table public.neighborhoods enable row level security;
alter table public.categories enable row level security;
alter table public.businesses enable row level security;
alter table public.availability_reports enable row level security;
alter table public.reviews enable row level security;
alter table public.favorites enable row level security;
alter table public.business_verifications enable row level security;
alter table public.notifications enable row level security;

-- Public Read Policies
create policy "Public read cities" on public.cities for select using (true);
create policy "Public read neighborhoods" on public.neighborhoods for select using (true);
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read approved businesses" on public.businesses for select using (listing_status = 'approved');
create policy "Public read reviews" on public.reviews for select using (true);
create policy "Public read reports" on public.availability_reports for select using (true);

-- Authenticated User Policies
create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id);
create policy "Users manage own favorites" on public.favorites for all using (auth.uid() = user_id);
create policy "Users submit reports" on public.availability_reports for insert with check (auth.uid() = reporter_id);
create policy "Users submit reviews" on public.reviews for insert with check (auth.uid() = author_id);
create policy "Owners update own business" on public.businesses for update using (auth.uid() = owner_id);
create policy "Users read own notifications" on public.notifications for select using (auth.uid() = user_id);
