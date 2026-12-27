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
public/works/           # Placeholder artwork (replace with real files)
docs/HANDOFF.md         # Content management + deployment + rollback guide
```

## Content & placeholders

**All artwork, project copy, and personal details are currently PLACEHOLDERS.**
They exist so the UI can be built and reviewed. Replace them with Muskan's real
assets and approved copy before publishing — see `docs/HANDOFF.md` and the
"Open items" list below.

## Open items to confirm before publishing

- [ ] Final About / hero / project copy
- [ ] Real artwork, motion, website, and t-shirt files + alt text
- [ ] Fashion website URL + approved screenshots
- [ ] Full list of design & animation software names
- [ ] Contact email + social links
- [ ] Portrait (optional) and treatment
- [ ] Domain name, GitHub owner, Vercel team, Supabase org

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm run start      # serve production build
npm run typecheck  # tsc --noEmit
node scripts/generate-placeholders.mjs  # regenerate placeholder SVGs
```

## License

See `LICENSE`. Content and artwork © Muskan Yadav.
