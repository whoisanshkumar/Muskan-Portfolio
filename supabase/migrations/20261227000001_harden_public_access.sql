-- Muskan Portfolio — forward-only public-access hardening
-- Applied after 20261227000000_init_schema.sql. Do not rerun the initial
-- migration or seed against an existing project.
--
-- 1. Categories now have the same explicit publication boundary as the other
--    public content tables. Existing categories remain published.
-- 2. Remove broad authenticated Storage writes. This site has no authenticated
--    admin client; dashboard/service-role administration bypasses RLS, while
--    anonymous and authenticated browser clients receive public read only.

alter table public.categories
  add column if not exists is_published boolean;

update public.categories
set is_published = true
where is_published is null;

alter table public.categories
  alter column is_published set default true,
  alter column is_published set not null;

drop policy if exists "public read categories" on public.categories;
create policy "public read categories"
  on public.categories for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "owner insert media" on storage.objects;
drop policy if exists "owner update media" on storage.objects;
drop policy if exists "owner delete media" on storage.objects;
