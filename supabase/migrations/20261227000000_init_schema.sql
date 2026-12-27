-- Muskan Portfolio — initial schema
-- All content tables follow the Phase 5 schema. RLS is enabled on every table.
-- Public read is restricted to is_published = true rows; contact_messages is
-- insert-only for anonymous users (no read/update/delete).

create extension if not exists "pgcrypto"; -- for gen_random_uuid()

-- ───────────────────────── categories ─────────────────────────
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  slug text not null unique,
  name text not null,
  sort_order integer not null default 0
);

-- ───────────────────────── artworks ─────────────────────────
create table if not exists public.artworks (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  description text,
  image_path text not null,
  width integer not null,
  height integer not null,
  alt_text text not null,
  is_published boolean not null default false,
  sort_order integer not null default 0
);

-- ───────────────────────── motion_pieces ─────────────────────────
create table if not exists public.motion_pieces (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  description text,
  preview_video_path text,
  poster_path text,
  full_video_path text,
  duration_seconds integer,
  is_published boolean not null default false,
  sort_order integer not null default 0
);

-- ───────────────────────── websites ─────────────────────────
create table if not exists public.websites (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  role text not null,
  stack text[] not null default '{}',
  live_url text not null,
  summary text not null default '',
  hero_image_path text,
  is_published boolean not null default false,
  sort_order integer not null default 0
);

-- ───────────────────────── tshirts ─────────────────────────
create table if not exists public.tshirts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  front_image_path text,
  back_image_path text,
  description text,
  is_published boolean not null default false,
  sort_order integer not null default 0
);

-- ───────────────────────── skills ─────────────────────────
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  category text not null,
  name text not null,
  description text,
  sort_order integer not null default 0,
  is_published boolean not null default false
);

-- ───────────────────────── contact_messages ─────────────────────────
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null,
  user_agent_hash text
);

-- ───────────────────────── Row Level Security ─────────────────────────
alter table public.categories enable row level security;
alter table public.artworks enable row level security;
alter table public.motion_pieces enable row level security;
alter table public.websites enable row level security;
alter table public.tshirts enable row level security;
alter table public.skills enable row level security;
alter table public.contact_messages enable row level security;

-- Public read: categories (no is_published flag; safe to expose)
create policy "public read categories"
  on public.categories for select
  to anon, authenticated
  using (true);

-- Public read: only published rows on content tables
create policy "public read published artworks"
  on public.artworks for select
  to anon, authenticated
  using (is_published = true);

create policy "public read published motion_pieces"
  on public.motion_pieces for select
  to anon, authenticated
  using (is_published = true);

create policy "public read published websites"
  on public.websites for select
  to anon, authenticated
  using (is_published = true);

create policy "public read published tshirts"
  on public.tshirts for select
  to anon, authenticated
  using (is_published = true);

create policy "public read published skills"
  on public.skills for select
  to anon, authenticated
  using (is_published = true);

-- Contact messages: anonymous may INSERT but may NOT read/update/delete.
create policy "anon insert contact_messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- No select/update/delete policies are created for contact_messages, so
-- anonymous and authenticated non-owner roles cannot read or modify them.

-- Owner (authenticated) full access is handled via the Supabase dashboard /
-- service role, which bypasses RLS. If you later add an admin panel, add
-- authenticated-only policies here scoped to the owner's user id.

-- ───────────────────────── Storage buckets ─────────────────────────
-- Public buckets for published media. Run these in the dashboard or via the
-- storage schema. Write access restricted to the owner (authenticated).
insert into storage.buckets (id, name, public)
values
  ('artworks', 'artworks', true),
  ('motion', 'motion', true),
  ('websites', 'websites', true),
  ('tshirts', 'tshirts', true)
on conflict (id) do nothing;

-- Storage RLS: public read on the media buckets, owner-only write.
create policy "public read artwork media"
  on storage.objects for select
  to public
  using (bucket_id in ('artworks','motion','websites','tshirts'));

create policy "owner insert media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id in ('artworks','motion','websites','tshirts'));

create policy "owner update media"
  on storage.objects for update
  to authenticated
  using (bucket_id in ('artworks','motion','websites','tshirts'));

create policy "owner delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id in ('artworks','motion','websites','tshirts'));
