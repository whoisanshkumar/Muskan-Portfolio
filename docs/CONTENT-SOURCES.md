# Content sources and import status

Source folder supplied by Muskan: **Google Drive → `muskan portfolio`**.

The raw connector downloads are kept locally in `google_drive/` (gitignored).
The optimized site assets are committed under `public/works/`.

## Imported static artwork

| Drive file | Site file | Display title |
| --- | --- | --- |
| `poster design/concert night.png` | `public/works/posters/concert-night.png` | Concert Night |
| `poster design/event.jpg` | `public/works/posters/uljhan-se-suljhan-tak-teal.jpg` | Uljhan Se Suljhan Tak — Teal |
| `poster design/ULJHAN SE.jpg` | `public/works/posters/uljhan-se-suljhan-tak-pink.jpg` | Uljhan Se Suljhan Tak — Pink |
| `poster design/Gottlich.jpg` | `public/works/posters/gottlich-we-are-open.jpg` | Gottlich — We Are Open |
| `poster design/IndependenceDay.jpg` | `public/works/posters/independence-day.jpg` | 15 August — Independence Day |
| `poster design/McD.jpg` | `public/works/posters/mcdonalds-fresh-and-trending.jpg` | McDonald’s — Fresh & Trending |
| `poster design/NoSmoking poster.jpg` | `public/works/posters/no-smoking.jpg` | No Smoking |
| `poster design/poster1.jpg` | `public/works/posters/one-teekha-look.jpg` | One Teekha Look |
| `poster design/poster2.jpg` | `public/works/posters/dil-bhi-laal.jpg` | Dil Bhi Laal, Vibe Bhi Laal |
| `Freelance youtube thumbnail/Thumbnail1.png` | `public/works/thumbnails/accept-this.png` | Accept This — YouTube Thumbnail |
| `Freelance youtube thumbnail/Thumbnail2.png` | `public/works/thumbnails/not-loneliness.png` | Not Loneliness — YouTube Thumbnail |
| `Instagram Creatives/instapost.jpg` | `public/works/instagram/slay-red-editorial.jpg` | Slay — Red Editorial |

Titles, descriptions, and alt text were drafted from the visible artwork and
filenames. Muskan confirmed the current metadata and source-to-media mappings
in chat on 2026-12-27.

## Imported motion pieces

| Drive file | Duration | Poster | Muted preview | Full original |
| --- | ---: | --- | --- | --- |
| `Instagram Creatives/New Drops!.mp4` | 10.000 s | `new-drops-poster.jpg` | `new-drops-preview.mp4` | `new-drops-full.mp4` |
| `Instagram Creatives/camstyle.mp4` | 9.167 s | `camstyle-poster.jpg` | `camstyle-preview.mp4` | `camstyle-full.mp4` |
| `Instagram Creatives/new trends.mp4` | 11.367 s | `new-trends-poster.jpg` | `new-trends-preview.mp4` | `new-trends-full.mp4` |

All motion files are under `public/works/motion/`. Poster frames were extracted
from the midpoint of each supplied video. Previews are muted H.264 MP4s scaled
to 720 px wide at 30 fps; the untouched supplied videos are preserved for the
full player. Display durations in the data are rounded to whole seconds.
Muskan confirmed the current motion titles, descriptions, and source mappings
in the same content review.

## Slay fashion website

- **Live URL:** https://muskan-0410.github.io/Slay/
- **Source document:** `Fashion website/Slay website.docx`
- **Public repository inspected:** https://github.com/muskan-0410/Slay
- **Confirmed stack:** HTML5, CSS3
- **Summary source:** the repository README supplied by Muskan

The URL, stack, and summary are now real. The supplied Drive file
`slay_screenshot.png` is stored at `public/works/websites/slay-screenshot.png`
and connected to `heroImagePath`. The screenshot uses `object-contain` so the
full image is preserved rather than cropped. Muskan confirmed the current
project copy and screenshot in chat on 2026-12-27.

## Supplied T-shirt mockups

| Uploaded file | Site file | View |
| --- | --- | --- |
| `8b0b7f70-ee24-4f20-aa76-e49160537bcb.jpg` | `public/works/tshirts/pavitra-paapi-front.jpg` | Front mockup; editor capture |
| `TeeDesign.jpg` | `public/works/tshirts/floral-portrait-front.jpg` | Front mockup; reference inset |

Both public files are byte-identical to the uploads and retain their original
dimensions. No back views were supplied, so no front/back toggle is shown.
Muskan confirmed both display titles and keeping the uploads uncropped on
2026-12-27; descriptions are intentionally `null` rather than invented copy.

## About and skills

Muskan supplied the final About copy directly in chat. It is stored in
`lib/data/seed.json` under `site.about`, including the emphasized closing
statement. The Skills section now uses her supplied **Creative & Design** and
**Technical** categories. React.js is labelled **Learning** and Python is
labelled **Basic**. HTML, CSS, and JavaScript are separate editable rows.
Skill descriptions are intentionally `null`; no proficiency claims were invented.

## Hero, closing, and contact

Muskan approved the current hero introduction and closing statement in chat.
The contact email is **yadavmuskan844@gmail.com**. She chose to show email only,
so the generic Instagram, GitHub, and LinkedIn links were removed rather than
published.

## Still needed before production

- Optional portrait and treatment
- Authorized preview browser, contact-form, rate-limit, Lighthouse, and cross-browser checks
- Final PR/preview review and explicit production merge/deployment approval
- Confirm the production canonical URL at launch

Supabase project creation, schema/seed setup, and the verified Vercel site URL
are complete. The Vercel domain was approved for initial launch; configuring
production-target environment variables is not production deployment approval.
