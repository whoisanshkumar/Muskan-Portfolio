"use client";

import { SectionHeading } from "@/components/primitives/SectionHeading";
import { RevealText } from "@/components/primitives/RevealText";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import { MediaFrame } from "@/components/primitives/MediaFrame";
import { Tag } from "@/components/primitives/Tag";

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-16 w-full border border-[var(--border)]"
        style={{ backgroundColor: value }}
        aria-hidden="true"
      />
      <p className="text-xs font-medium text-[var(--off-white)]">{name}</p>
      <p className="font-mono text-[0.65rem] text-[var(--text-dim)]">{value}</p>
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main className="px-[var(--gutter)] py-24">
      <div className="mx-auto max-w-content space-y-20">
        <header>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent-strong)]">
            Design system
          </p>
          <h1 className="display-type mt-3 text-display-md text-[var(--off-white)]">
            Styleguide
          </h1>
          <p className="mt-4 max-w-prose text-sm text-[var(--text-muted)]">
            Every shared primitive, shown at desktop and mobile widths. Resize
            the window to verify responsive behaviour.
          </p>
        </header>

        {/* Palette */}
        <section aria-labelledby="sg-palette">
          <h2
            id="sg-palette"
            className="mb-6 font-display text-xl font-bold uppercase text-[var(--off-white)]"
          >
            Palette
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            <Swatch name="Wine" value="#4A1025" />
            <Swatch name="Burgundy" value="#64152F" />
            <Swatch name="Oxblood" value="#32101E" />
            <Swatch name="Charcoal" value="#171719" />
            <Swatch name="Dark grey" value="#252528" />
            <Swatch name="Mid grey" value="#77777D" />
            <Swatch name="Light grey" value="#D5D3D4" />
            <Swatch name="Off-white" value="#F2EFF0" />
          </div>
          <p className="mt-4 text-xs text-[var(--text-dim)]">
            Accent for text on charcoal uses a brightened burgundy (#8A2142) to
            meet WCAG AA contrast.
          </p>
        </section>

        {/* Typography */}
        <section aria-labelledby="sg-type">
          <h2
            id="sg-type"
            className="mb-6 font-display text-xl font-bold uppercase text-[var(--off-white)]"
          >
            Typography
          </h2>
          <div className="space-y-6">
            <p className="display-type text-display-lg text-[var(--off-white)]">
              Display LG
            </p>
            <p className="display-type text-display-md text-[var(--off-white)]">
              Display MD
            </p>
            <p className="display-type text-display-sm text-[var(--off-white)]">
              Display SM
            </p>
            <p className="font-display text-statement font-bold text-[var(--off-white)]">
              Statement text — Syne bold
            </p>
            <p className="max-w-prose text-base text-[var(--text-muted)]">
              Body text — Inter regular. The quick brown fox jumps over the lazy
              dog. Readable line length and comfortable leading for longer
              passages.
            </p>
          </div>
        </section>

        {/* Primitives */}
        <section aria-labelledby="sg-primitives" className="space-y-12">
          <h2
            id="sg-primitives"
            className="font-display text-xl font-bold uppercase text-[var(--off-white)]"
          >
            Primitives
          </h2>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
              SectionHeading
            </p>
            <SectionHeading
              index="01"
              title="Section title"
              kicker="Kicker text"
            />
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
              RevealText (line-by-line clip reveal)
            </p>
            <RevealText
              as="p"
              text={"First line reveals.\nSecond line follows.\nThird completes."}
              className="display-type text-statement text-[var(--off-white)]"
            />
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
              MagneticButton
            </p>
            <div className="flex flex-wrap gap-4">
              <MagneticButton href="#sg-primitives">
                Primary action
              </MagneticButton>
              <MagneticButton onClick={() => {}}>Button action</MagneticButton>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
              Tag
            </p>
            <div className="flex flex-wrap gap-2">
              <Tag>Next.js</Tag>
              <Tag>TypeScript</Tag>
              <Tag>Motion</Tag>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
              MediaFrame (aspect ratio preserved)
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Desktop-width frame */}
              <div className="hidden md:block">
                <MediaFrame
                  src="/works/posters/concert-night.png"
                  alt="Concert Night poster used as a portrait MediaFrame example"
                  width={1587}
                  height={2244}
                />
              </div>
              {/* Mobile-width frame */}
              <div className="mx-auto w-full max-w-[375px]">
                <MediaFrame
                  src="/works/thumbnails/accept-this.png"
                  alt="Accept This thumbnail used as a landscape MediaFrame example at mobile width"
                  width={1280}
                  height={720}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contrast note */}
        <section
          aria-labelledby="sg-a11y"
          className="border-t border-[var(--border)] pt-8"
        >
          <h2
            id="sg-a11y"
            className="mb-4 font-display text-xl font-bold uppercase text-[var(--off-white)]"
          >
            Accessibility notes
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-[var(--text-muted)]">
            <li>Body text (#D5D3D4) on charcoal (#171719) exceeds WCAG AA.</li>
            <li>
              Accent text uses #8A2142 on charcoal to stay above 4.5:1.
            </li>
            <li>All interactive elements have visible :focus-visible outlines.</li>
            <li>
              Reduced-motion disables intro, reveals, marquee and custom cursor.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
