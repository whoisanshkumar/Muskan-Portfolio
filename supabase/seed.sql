-- Muskan Portfolio — seed data
-- Mirrors lib/data/seed.json. Run AFTER the migrations on a fresh project.
-- Media paths below reference the committed local files in public/works.
-- After uploading media to Supabase Storage, replace them with storage object
-- paths or full public URLs. Draft rows use is_published = false and are hidden
-- by RLS. Two supplied T-shirt front-view mockups are included; no back views
-- were supplied. Muskan confirmed the current media metadata on 2026-12-27.

-- ── Categories ──
insert into public.categories (id, slug, name, is_published, sort_order) values
  ('11111111-1111-1111-1111-111111111111', 'posters',    'Poster Design',         true, 1),
  ('55555555-5555-5555-5555-555555555555', 'thumbnails', 'YouTube Thumbnails',    true, 2),
  ('66666666-6666-6666-6666-666666666666', 'instagram',  'Instagram Creatives',   true, 3),
  ('22222222-2222-2222-2222-222222222222', 'motion',     'Motion Design',         true, 4),
  ('33333333-3333-3333-3333-333333333333', 'websites',   'Website Development',   true, 5),
  ('44444444-4444-4444-4444-444444444444', 'tshirts',    'T-shirt Designs',       true, 6)
on conflict (id) do nothing;

-- ── Skills ──
-- Names and proficiency labels supplied by Muskan. Descriptions are intentionally
-- NULL rather than inventing expertise. HTML, CSS, and JavaScript are separate
-- rows so each can be edited independently in the dashboard.
insert into public.skills (id, category, name, description, sort_order, is_published) values
  ('a0000000-0000-0000-0000-000000000001', 'Creative & Design', 'Graphic Design', null, 1, true),
  ('a0000000-0000-0000-0000-000000000002', 'Creative & Design', 'Poster & Promotional Design', null, 2, true),
  ('a0000000-0000-0000-0000-000000000003', 'Creative & Design', 'Canva', null, 3, true),
  ('a0000000-0000-0000-0000-000000000004', 'Creative & Design', 'Visual Communication', null, 4, true),
  ('a0000000-0000-0000-0000-000000000005', 'Creative & Design', 'Creative Ideation', null, 5, true),
  ('a0000000-0000-0000-0000-000000000006', 'Creative & Design', 'Branding & Aesthetic Development', null, 6, true),
  ('a0000000-0000-0000-0000-000000000007', 'Technical', 'HTML', null, 7, true),
  ('a0000000-0000-0000-0000-000000000008', 'Technical', 'CSS', null, 8, true),
  ('a0000000-0000-0000-0000-000000000009', 'Technical', 'JavaScript', null, 9, true),
  ('a0000000-0000-0000-0000-000000000010', 'Technical', 'React.js (Learning)', null, 10, true),
  ('a0000000-0000-0000-0000-000000000011', 'Technical', 'Java', null, 11, true),
  ('a0000000-0000-0000-0000-000000000012', 'Technical', 'Python (Basic)', null, 12, true),
  ('a0000000-0000-0000-0000-000000000013', 'Technical', 'SQL', null, 13, true)
on conflict (id) do nothing;

-- ── Static artwork: posters, thumbnails, and Instagram creatives ──
insert into public.artworks (id, category_id, title, description, image_path, width, height, alt_text, is_published, sort_order) values
  ('b0000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Concert Night', 'GLA University Saarthi poster for a Chase Atlantic concert night, dated 1 January 2025 at K.C. Ground.', '/works/posters/concert-night.png', 1587, 2244, 'Concert Night poster with red stage lighting, Chase Atlantic branding, and GLA University event details.', true, 1),
  ('b0000000-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Uljhan Se Suljhan Tak — Teal', 'Mental-health and anxiety-management workshop poster using a teal palette and an illustrated counselling scene.', '/works/posters/uljhan-se-suljhan-tak-teal.jpg', 1587, 2244, 'Teal Uljhan Se Suljhan Tak workshop poster with an illustrated counselling scene and GLA University branding.', true, 2),
  ('b0000000-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'Uljhan Se Suljhan Tak — Pink', 'Pink edition of the Uljhan Se Suljhan Tak mental-health workshop poster, with head silhouettes and line illustrations.', '/works/posters/uljhan-se-suljhan-tak-pink.jpg', 1587, 2245, 'Pink mental-health workshop poster with two head silhouettes, tangled line artwork, and GLA University branding.', true, 3),
  ('b0000000-0000-0000-0000-000000000004', '11111111-1111-1111-1111-111111111111', 'Gottlich — We Are Open', 'Opening announcement for Gottlich Pizzeria & Cafe, featuring pizza photography, a menu QR code, and contact details.', '/works/posters/gottlich-we-are-open.jpg', 1080, 1920, 'Gottlich Pizzeria and Cafe opening poster with a large pizza, We Are Open typography, and a menu QR code.', true, 4),
  ('b0000000-0000-0000-0000-000000000005', '11111111-1111-1111-1111-111111111111', '15 August — Independence Day', 'GLA University Students’ Welfare poster celebrating 15 August with a large numeral over the Indian tricolour.', '/works/posters/independence-day.jpg', 1080, 1080, 'Independence Day poster with a large blue 15 August numeral over saffron, white, and green clouds.', true, 5),
  ('b0000000-0000-0000-0000-000000000006', '11111111-1111-1111-1111-111111111111', 'McDonald’s — Fresh & Trending', 'McDonald’s ‘Fresh & Trending’ promotional creative with food photography and McDelivery packaging.', '/works/posters/mcdonalds-fresh-and-trending.jpg', 1080, 1080, 'McDonald’s promotional poster with a burger, fries, Coca-Cola, chicken pieces, and McDelivery bag.', true, 6),
  ('b0000000-0000-0000-0000-000000000007', '11111111-1111-1111-1111-111111111111', 'No Smoking', 'Anti-smoking poster combining a burning cigarette, smoke, and graveyard imagery.', '/works/posters/no-smoking.jpg', 1587, 2244, 'No Smoking poster with a burning cigarette, dark smoke, a no-smoking symbol, and graveyard silhouettes.', true, 7),
  ('b0000000-0000-0000-0000-000000000008', '11111111-1111-1111-1111-111111111111', 'One Teekha Look', 'Illustrated fashion poster reading ‘One Teekha Look and You’re Lit!’', '/works/posters/one-teekha-look.jpg', 1556, 2000, 'Illustrated poster of a woman in traditional Indian clothing with One Teekha Look and You’re Lit banners.', true, 8),
  ('b0000000-0000-0000-0000-000000000009', '11111111-1111-1111-1111-111111111111', 'Dil Bhi Laal, Vibe Bhi Laal', 'Pink typographic illustration reading ‘Dil Bhi Laal, Vibe Bhi Laal,’ framed by red chillies.', '/works/posters/dil-bhi-laal.jpg', 1414, 2000, 'Pink Dil Bhi Laal Vibe Bhi Laal poster with an illustrated woman’s portrait and red chilli borders.', true, 9),
  ('b0000000-0000-0000-0000-000000000010', '55555555-5555-5555-5555-555555555555', 'Accept This — YouTube Thumbnail', 'Freelance YouTube thumbnail built around the phrase ‘Accept This’ and a three-person photo composition.', '/works/thumbnails/accept-this.png', 1280, 720, 'YouTube thumbnail with large yellow Accept This typography and three people in a split photo composition.', true, 10),
  ('b0000000-0000-0000-0000-000000000011', '55555555-5555-5555-5555-555555555555', 'Not Loneliness — YouTube Thumbnail', 'Freelance YouTube thumbnail built around the phrase ‘Not Loneliness’ and a three-person photo composition.', '/works/thumbnails/not-loneliness.png', 1280, 720, 'YouTube thumbnail with large yellow Not Loneliness typography and three people in a split photo composition.', true, 11),
  ('b0000000-0000-0000-0000-000000000012', '66666666-6666-6666-6666-666666666666', 'Slay — Red Editorial', 'Instagram creative for Slay using red fashion editorial imagery and a social-post layout.', '/works/instagram/slay-red-editorial.jpg', 1080, 1350, 'Instagram post mockup for @slay featuring red fashion editorial photos and social interface elements.', true, 12)
on conflict (id) do nothing;

-- ── Motion pieces ──
insert into public.motion_pieces (id, title, description, preview_video_path, poster_path, full_video_path, duration_seconds, is_published, sort_order) values
  ('c0000000-0000-0000-0000-000000000001', 'New Drops!', 'Slay fashion creative with ‘New Look’ typography, a safety-pin motif, and a shop-now message.', '/works/motion/new-drops-preview.mp4', '/works/motion/new-drops-poster.jpg', '/works/motion/new-drops-full.mp4', 10, true, 1),
  ('c0000000-0000-0000-0000-000000000002', 'Camstyle', 'Fashion portrait presented inside a digital-camera interface.', '/works/motion/camstyle-preview.mp4', '/works/motion/camstyle-poster.jpg', '/works/motion/camstyle-full.mp4', 9, true, 2),
  ('c0000000-0000-0000-0000-000000000003', 'New Trends', 'Editorial fashion visual featuring a white outfit and boots in a garden setting.', '/works/motion/new-trends-preview.mp4', '/works/motion/new-trends-poster.jpg', '/works/motion/new-trends-full.mp4', 11, true, 3)
on conflict (id) do nothing;

-- ── Websites ──
-- URL, stack, and summary verified from the supplied Slay document/repository.
-- The homepage screenshot was supplied in Drive as slay_screenshot.png.
-- Muskan confirmed the current project copy and screenshot on 2026-12-27.
insert into public.websites (id, title, role, stack, live_url, summary, hero_image_path, is_published, sort_order) values
  ('d0000000-0000-0000-0000-000000000001', 'Slay — Fashion Landing Page', 'Front-end Development', array['HTML5','CSS3'], 'https://muskan-0410.github.io/Slay/', 'A modern, responsive front-end landing page built using HTML and CSS. This project focuses on clean UI, typography, and layout fundamentals.', '/works/websites/slay-screenshot.png', true, 1)
on conflict (id) do nothing;

-- ── T-shirts ──
-- Two supplied front-view mockups. No back views were supplied, so back_image_path
-- remains NULL and the UI does not show a front/back toggle. Muskan confirmed
-- both titles and the uncropped uploads; descriptions are intentionally NULL.
insert into public.tshirts (id, title, front_image_path, back_image_path, description, is_published, sort_order) values
  ('e0000000-0000-0000-0000-000000000001', 'पवित्र पापी — T-shirt Design', '/works/tshirts/pavitra-paapi-front.jpg', null, null, true, 1),
  ('e0000000-0000-0000-0000-000000000002', 'Floral Portrait — T-shirt Design', '/works/tshirts/floral-portrait-front.jpg', null, null, true, 2)
on conflict (id) do nothing;
