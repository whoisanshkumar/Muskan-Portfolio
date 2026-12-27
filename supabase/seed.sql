-- Muskan Portfolio — seed data
-- Mirrors lib/data/seed.json so the UI can be developed against either source.
-- Run AFTER the migrations. Idempotent via fixed UUIDs + on conflict do nothing.
-- NOTE: rows marked is_published = false are placeholders pending real content
-- and will NOT be publicly readable (RLS). Flip them true once real files/copy
-- are supplied.

-- ── Categories ──
insert into public.categories (id, slug, name, sort_order) values
  ('11111111-1111-1111-1111-111111111111', 'posters',  'Posters & Graphic Design', 1),
  ('22222222-2222-2222-2222-222222222222', 'motion',   'Motion Design',            2),
  ('33333333-3333-3333-3333-333333333333', 'websites', 'Website Development',      3),
  ('44444444-4444-4444-4444-444444444444', 'tshirts',  'T-shirt Designs',          4)
on conflict (id) do nothing;

-- ── Skills ──
insert into public.skills (id, category, name, description, sort_order, is_published) values
  ('a0000000-0000-0000-0000-000000000001', 'Programming & Web', 'Java',           'Application and backend development.',        1, true),
  ('a0000000-0000-0000-0000-000000000002', 'Programming & Web', 'Python',         'Scripting, automation and data work.',        2, true),
  ('a0000000-0000-0000-0000-000000000003', 'Programming & Web', 'C',              'Systems-level fundamentals.',                 3, true),
  ('a0000000-0000-0000-0000-000000000004', 'Programming & Web', 'SQL',            'Relational data modelling and queries.',      4, true),
  ('a0000000-0000-0000-0000-000000000005', 'Programming & Web', 'HTML',           'Semantic, accessible markup.',                5, true),
  ('a0000000-0000-0000-0000-000000000006', 'Programming & Web', 'CSS',            'Layout, type and motion systems.',            6, true),
  ('a0000000-0000-0000-0000-000000000007', 'Programming & Web', 'JavaScript',     'Interactive front-end behaviour.',            7, true),
  ('a0000000-0000-0000-0000-000000000008', 'Programming & Web', 'React',          'Component-driven interfaces.',                8, true),
  ('a0000000-0000-0000-0000-000000000009', 'Programming & Web', 'Linux (basics)', 'Shell, filesystems and deployment.',          9, true),
  -- Placeholders (unpublished until real tool names are supplied):
  ('a0000000-0000-0000-0000-000000000010', 'Design & Creative Tools', 'Tool — pending', 'PLACEHOLDER: supply design software names.', 10, false),
  ('a0000000-0000-0000-0000-000000000011', 'Motion & Animation',      'Tool — pending', 'PLACEHOLDER: supply motion software names.', 11, false)
on conflict (id) do nothing;

-- ── Artworks (posters) — placeholder SVGs; replace image_path with real uploads ──
insert into public.artworks (id, category_id, title, description, image_path, width, height, alt_text, is_published, sort_order) values
  ('b0000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Untitled Poster 01', 'PLACEHOLDER — replace with real poster.', '/works/posters/01.svg', 1200, 1600, 'Placeholder poster, portrait (replace).', true, 1),
  ('b0000000-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Untitled Poster 02', 'PLACEHOLDER — replace with real poster.', '/works/posters/02.svg', 1600, 1200, 'Placeholder poster, landscape (replace).', true, 2),
  ('b0000000-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'Untitled Poster 03', 'PLACEHOLDER — replace with real poster.', '/works/posters/03.svg', 1200, 1500, 'Placeholder poster, portrait (replace).', true, 3),
  ('b0000000-0000-0000-0000-000000000004', '11111111-1111-1111-1111-111111111111', 'Untitled Poster 04', 'PLACEHOLDER — replace with real poster.', '/works/posters/04.svg', 1400, 1400, 'Placeholder poster, square (replace).', true, 4),
  ('b0000000-0000-0000-0000-000000000005', '11111111-1111-1111-1111-111111111111', 'Untitled Poster 05', 'PLACEHOLDER — replace with real poster.', '/works/posters/05.svg', 1200, 1700, 'Placeholder poster, tall (replace).', true, 5),
  ('b0000000-0000-0000-0000-000000000006', '11111111-1111-1111-1111-111111111111', 'Untitled Poster 06', 'PLACEHOLDER — replace with real poster.', '/works/posters/06.svg', 1600, 1000, 'Placeholder poster, panoramic (replace).', true, 6)
on conflict (id) do nothing;

-- ── Motion pieces — placeholder (no video supplied yet) ──
insert into public.motion_pieces (id, title, description, preview_video_path, poster_path, full_video_path, duration_seconds, is_published, sort_order) values
  ('c0000000-0000-0000-0000-000000000001', 'Motion Reel 01', 'PLACEHOLDER: no motion files supplied yet.', null, '/works/motion/01-poster.svg', null, null, true, 1)
on conflict (id) do nothing;

-- ── Websites — placeholder; confirm real fashion-site URL before publishing ──
insert into public.websites (id, title, role, stack, live_url, summary, hero_image_path, is_published, sort_order) values
  ('d0000000-0000-0000-0000-000000000001', 'Fashion Boutique Site', 'Design & Build', array['Next.js','TypeScript','CSS'], 'https://example.com', 'PLACEHOLDER: replace with real fashion website URL and approved copy.', '/works/websites/01.svg', true, 1),
  ('d0000000-0000-0000-0000-000000000002', 'Studio Landing Page', 'Front-end', array['React','Framer Motion'], 'https://example.com', 'PLACEHOLDER: replace with a real case study.', '/works/websites/02.svg', true, 2)
on conflict (id) do nothing;

-- ── T-shirts — placeholder mockups ──
insert into public.tshirts (id, title, front_image_path, back_image_path, description, is_published, sort_order) values
  ('e0000000-0000-0000-0000-000000000001', 'Tee — Mark I',  '/works/tshirts/01-front.svg', '/works/tshirts/01-back.svg',  'PLACEHOLDER: replace with real design copy.', true, 1),
  ('e0000000-0000-0000-0000-000000000002', 'Tee — Mark II', '/works/tshirts/02-front.svg', '/works/tshirts/02-back.svg', 'PLACEHOLDER: replace with real design copy.', true, 2)
on conflict (id) do nothing;
