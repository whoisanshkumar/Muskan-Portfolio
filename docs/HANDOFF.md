# Handoff — Muskan Yadav Portfolio

This document covers how to **update content**, **add artwork/videos**, **deploy**,
and **roll back**, plus **who holds access** to each account.

> **Status:** Supplied copy and media are integrated and confirmed. Supabase is
> configured and migrations through `20261227000002_validate_contact_insert`
> are applied. The latest Vercel preview builds successfully, but deployment
> protection currently requires an authenticated preview session for browser
> checks. No production deployment or production promotion has been approved.
> See `docs/CONTENT-SOURCES.md`.

---

## 1. Accounts & access

| Service   | Who holds access              | Notes                                   |
| --------- | ----------------------------- | --------------------------------------- |
| GitHub    | `whoisanshkumar` (owner)      | Repo: `Muskan-Portfolio`. `main` protected (PR required). |
| Vercel    | `whoisanshkumar's projects` team (owner) | Project `muskan-portfolio` linked to GitHub; no production deployment live. |
| Supabase  | `whoisanshkumar's Org`        | Project `muskan-protfolio` (`amedpcdrxkezkfjmomgd`) is active; schema and seed are applied. |
| Domain    | Vercel project domain          | `muskan-portfolio-sepia.vercel.app` is verified; a custom registrar domain is optional. |

**Access note:** keep Supabase service-role and `sb_secret` credentials out of
browser code and all `NEXT_PUBLIC_*` variables. Production use still requires
explicit approval after the final preview review.

---

## 2. Environment variables

Copy `.env.example` → `.env.local` for local dev. The five variables below are
currently configured in **Vercel** for Development, Preview, and Production;
that configuration is not approval to promote or use Production:

| Variable                          | Where it comes from                          |
| --------------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`        | Supabase → Project Settings → API → URL      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`   | Supabase → Project Settings → API → anon key |
| `NEXT_PUBLIC_SITE_URL`            | Your production domain (e.g. `https://…`)    |
| `NEXT_PUBLIC_SITE_NAME`           | `Muskan Yadav`                               |
| `CONTACT_RATE_LIMIT_SECRET`       | Any long random string (rate-limit salt)     |

- The **anon key is safe to expose** in the browser — Row Level Security governs
  what it can read/write.
- **Never** put the Supabase **service-role key** or new `sb_secret` key in any
  `NEXT_PUBLIC_*` variable or client code. It bypasses RLS and must stay
  server-only (this project does not currently need either credential).
- `CONTACT_RATE_LIMIT_SECRET` is stored as a sensitive Vercel variable. The
  in-memory limiter still needs an authorized deployed-form test; do not treat
  the variable's presence as proof of end-to-end rate limiting.

---

## 3. Updating content in Supabase

All work sections read from Supabase when env vars are present; otherwise they
fall back to `lib/data/seed.json`. The homepage revalidates every **60 seconds**
(`export const revalidate = 60`), so edits appear without a redeploy.

Open **Supabase → Table Editor** and edit rows directly:

| Table            | Feeds section            | Publish a row by setting… |
| ---------------- | ------------------------ | ------------------------- |
| `skills`         | Skills & Tools           | `is_published = true`     |
| `artworks`       | Posters & Graphic Design | `is_published = true`     |
| `motion_pieces`  | Motion & Animation       | `is_published = true`     |
| `websites`       | Website Development      | `is_published = true`     |
| `tshirts`        | T-shirt Designs          | `is_published = true`     |
| `categories`     | Poster categories        | `is_published = true`     |
| `contact_messages` | Contact form inbox     | validated insert-only; read in dashboard |

**RLS rule of thumb:** anonymous visitors can only `SELECT` published content
rows, including categories. Drafts stay hidden until you publish them. Anonymous
users can `INSERT` into `contact_messages` only when the row passes the RLS
validation policy; they cannot read, update, or delete messages. Storage media
buckets are public-read only for browser roles; dashboard/service-role administration
is used for writes because this site has no authenticated admin client.

### Site copy (hero, about, contact links, closing)

These live in `lib/data/seed.json` under the `site` key (there is no DB table for
them per the agreed schema). To change the hero tagline, About paragraphs, contact
email, or social links, edit `lib/data/seed.json` and redeploy. (If you'd like these
editable in the dashboard too, add a `site_content` table — a small follow-up.)

---

## 4. Adding artwork & videos

### Artwork / posters
1. Upload the image to **Supabase → Storage → `artworks`** bucket (public read).
2. Copy the object path (e.g. `posters/my-poster.jpg`).
3. In **Table Editor → `artworks`**, add a row:
   - `image_path`: the storage path **or** a full public URL **or** a local `/works/...` path
   - `width` / `height`: intrinsic pixel dimensions (preserves aspect ratio, prevents CLS)
   - `alt_text`: meaningful description (required for accessibility)
   - `is_published = true`, set `sort_order`

### Motion pieces
1. Upload an **MP4** (and optionally **WebM**) preview + a **poster frame** image to
   the `motion` bucket.
2. Add a `motion_pieces` row with `preview_video_path`, `poster_path`,
   `full_video_path`, and `duration_seconds`.
3. Previews are **muted + looping**, pause off-screen, and are replaced by the poster
   frame for reduced-motion / data-saver users. The full player only loads on click.

### Websites & T-shirts
Same pattern — upload screenshots/mockups to the `websites` / `tshirts` buckets and
add rows. T-shirts support separate `front_image_path` and `back_image_path`.

### Local-only development
Drop files into `public/works/...` and reference them as `/works/...` in
`lib/data/seed.json` and `supabase/seed.sql`. The legacy
`scripts/generate-placeholders.mjs` targets removed placeholder assets; do not
run it for the current supplied media.

---

## 5. Deploying

- **Preview:** every push to a branch triggers a Vercel preview deployment.
- **Production:** merge a PR into `main` (squash-merge). `main` is protected — no
  direct pushes.

```bash
# local verification before opening a PR
npm run typecheck
npm run build
```

1. Open a PR from your feature branch → `main` with the phase's "Done when" checklist.
2. Review the Vercel preview link in an authorized session. The current project
   uses Vercel SSO protection for non-custom deployment URLs; do not bypass it.
3. Confirm Production env vars are set (see §2), then obtain explicit production
   approval after the final preview checks.
4. Only after that approval, squash-merge. Vercel deploys `main` to production
   automatically; verify the production canonical URL and smoke-test it.

---

## 6. Rolling back

In **Vercel → Project → Deployments**, find a previous healthy deployment and click
**Promote to Production**. This instantly serves the earlier build without a new
commit. (Redeploying a specific commit also works.)

For content mistakes, revert the row in Supabase — no redeploy needed.

---

## 7. Contact form

- Submits via a **Next.js Server Action** (`app/actions/contact.ts`).
- Validated with **zod** on client and server; includes a **honeypot** field and a
  simple **per-IP rate limit (5/hour)**.
- Writes to `contact_messages`. Read submissions in **Supabase → Table Editor**.
- Migration `20261227000002_validate_contact_insert` replaces the former
  `WITH CHECK (true)` policy with `validated insert contact_messages`. RLS now
  enforces trimmed name length 2–80, email length 3–160 plus a basic email shape,
  message length 10–2000, and an optional user-agent hash of 1–128 characters.
  There are deliberately no anonymous SELECT, UPDATE, or DELETE policies.
- **Note:** the rate limit is in-memory (resets on cold start / per instance), and
  RLS validation is not spam prevention. Keep the honeypot and limiter; for
  production scale, move the limiter to a Supabase `rate_limits` table or
  Vercel KV/Upstash. A server-only validated RPC/Edge Function is an optional
  stronger boundary if direct anonymous table inserts are later disallowed.
- Without Supabase env vars the form runs in **demo mode** (logs, doesn't persist) so
  the UI flow can be tested locally.

---

## 8. Accessibility & performance notes

- Reduced-motion disables the intro, scroll reveals, marquee, and custom cursor.
- All content is server-rendered, so the site is fully usable with JS disabled.
- Lightbox: arrow-key nav, Escape to close, focus trap, focus returned to trigger.
- Imagery uses `next/image` with intrinsic dimensions (no layout shift) and lazy loading.
- **Known dependency note:** `npm audit` flags a `postcss` advisory inside Next's own
  vendored build tooling (build-time only, not reachable from user input at runtime).
  The fix requires upgrading to Next 16 — tracked as a follow-up, not a runtime risk.

---

## 9. Pre-launch checklist

- [x] Imported Drive assets, titles, descriptions, alt text, and mappings confirmed
- [x] T-shirt titles, uncropped uploads, and Slay project copy confirmed
- [x] Hero introduction and closing copy approved; About and skills are supplied
- [x] Slay homepage screenshot imported from Drive; full image is preserved
- [x] Contact links decided: supplied email only; generic social links removed
- [x] Two T-shirt front-view mockups supplied; no back views were provided
- [x] Connect Supabase, run migrations + seed, verify RLS with rolled-back anon-role tests
- [x] Set Vercel env vars for Development + Preview + Production (production use still gated)
- [x] Deploy a real-content preview; build and GitHub checks pass
- [ ] Complete authorized preview browser/contact/rate-limit testing (SSO protection currently blocks unauthenticated fetches)
- [ ] Final PR/preview review and explicit production merge/deployment approval
- [x] Set `NEXT_PUBLIC_SITE_URL` to the verified Vercel URL; confirm the production canonical at launch
- [ ] Run Lighthouse (target: Performance ≥85, Accessibility ≥95, Best Practices ≥95, SEO ≥95; LCP <2.5s)
- [ ] Manual test: iOS Safari, Android Chrome, desktop Chrome, desktop Firefox
