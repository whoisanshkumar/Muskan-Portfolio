# Muskan Yadav — Portfolio

> *Part code, part canvas, entirely driven by curiosity.*

An interactive digital art exhibition — not a résumé template. This site presents
Muskan Yadav's work across **code, design, poster art, motion, and websites**,
with the work as the focus and the creator as the frame.

## Stack

- **Next.js 15** (App Router) + **TypeScript** + **Tailwind CSS**
- **Framer Motion** for UI transitions (reduced-motion aware throughout)
- **Supabase** (Postgres + Storage + Row Level Security) for content & contact
- **Vercel** for hosting (preview per branch, production from `main`)

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in Supabase URL + anon key (optional for local dev)
npm run dev                  # http://localhost:3000
```

The site builds and runs **without** a live Supabase project — it falls back to
local seed data in `lib/data/seed.json`. Connect Supabase to edit content without
a redeploy.

## Routes

| Route          | Purpose                                              |
| -------------- | ---------------------------------------------------- |
| `/`            | The exhibition (hero, about, skills, work, contact)  |
| `/styleguide`  | Design-system primitives at desktop + mobile widths  |
| `/sitemap.xml` | SEO sitemap                                          |
| `/robots.txt`  | Crawler rules                                        |

## Project structure

```
app/                    # App Router pages, layout, server actions
  actions/contact.ts    # Contact Server Action (zod + honeypot + rate limit)
  page.tsx              # Homepage (assembles all sections)
  styleguide/           # Design-system reference route
components/
  primitives/           # SectionHeading, RevealText, MagneticButton, MediaFrame, Tag
  sections/             # About, Skills, Posters, Motion, Websites, Tshirts, Contact, Closing
  Intro.tsx             # Kinetic intro (skippable, once per session)
  Lightbox.tsx          # Accessible lightbox (keyboard nav + focus trap)
  MotionCard.tsx        # Video preview w/ off-screen pause + data-saver fallback
lib/
  data/queries.ts       # Data access (Supabase w/ local-seed fallback)
  data/seed.json        # Local content seed (mirrors supabase/seed.sql)
  supabase/             # Browser + server Supabase clients
  validations/          # Shared zod schemas
supabase/
  migrations/           # Timestamped SQL schema + RLS + storage policies
  seed.sql              # Seed rows matching lib/data/seed.json
public/works/           # Real artwork, thumbnails, social creatives, and motion media
docs/HANDOFF.md         # Content management + deployment + rollback guide
docs/CONTENT-SOURCES.md # Drive import map and outstanding content
```

## Content status

Real assets have been imported from Muskan's supplied Drive folder:

- **9 posters**, **2 YouTube thumbnails**, and **1 Instagram creative**
- **3 motion pieces** with real poster frames, optimized muted previews, and
  original full-quality videos
- The **Slay fashion website** URL, confirmed HTML5/CSS3 stack, supplied
  project summary, and Drive homepage screenshot
- **Two supplied T-shirt front-view mockups** (no back views were supplied)
- Muskan's supplied **About copy** and **Creative & Design / Technical** skills
- A social-sharing image built from the supplied name, tagline, and artwork

See `docs/CONTENT-SOURCES.md` for the complete source-to-site file map.

**The current launch copy and media are confirmed.** Supabase and Vercel preview
infrastructure are configured; authorized preview testing and final release checks
remain. Contact currently shows Muskan's supplied email only. Anonymous contact
inserts are validated by RLS and remain insert-only.

## Open items to confirm before publishing

- [x] Hero introduction and closing copy approved
- [x] Imported artwork/motion titles, descriptions, alt text, and mappings confirmed
- [x] T-shirt titles, uncropped uploads, and Slay project copy confirmed
- [x] Slay homepage screenshot imported from Drive
- [x] Contact links decided: supplied email only; generic social links removed
- [x] Two T-shirt front-view mockups supplied; no back views were provided
- [ ] Portrait (optional) and treatment
- [x] Supabase project confirmed; Vercel domain selected for initial launch
- [x] Supabase schema/seed and Vercel environment variables configured
- [ ] Authorized final preview review, Lighthouse, and cross-browser checks
- [ ] Final PR/preview approval and explicit production deployment authorization

The Vercel project `muskan-portfolio` is linked to this repository. The latest
preview builds successfully, but its deployment URL is protected by Vercel SSO.
No production deployment is currently live.

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm run start      # serve production build
npm run typecheck  # tsc --noEmit
```

## License

See `LICENSE`. Content and artwork © Muskan Yadav.
