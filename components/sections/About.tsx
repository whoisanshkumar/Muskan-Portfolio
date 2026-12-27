import type { SiteContent } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";

/**
 * About — expressive, first-person, and intentionally static so the copy is
 * always visible, including with JavaScript or animations disabled.
 */
export function About({ content }: { content: SiteContent["about"] }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] px-[var(--gutter)] py-20 md:py-32"
    >
      <div className="mx-auto max-w-content">
        <div id="about-heading">
          <SectionHeading index="01" title={content.heading} kicker="The creator" />
        </div>

        <div className="grid gap-12 md:grid-cols-12">
          {/* Supplied pull statement — always visible, never opacity-hidden. */}
          <div className="md:col-span-5">
            <p className="display-type whitespace-pre-line text-statement text-[var(--off-white)]">
              {content.statement}
            </p>
            <div
              aria-hidden="true"
              className="mt-8 h-px w-24 bg-[var(--accent-strong)]"
            />
          </div>

          {/* Larger, brighter body copy for comfortable reading. */}
          <div className="space-y-6 md:col-span-6 md:col-start-7">
            {content.body.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-prose text-lg leading-8 text-[var(--off-white)] md:text-xl"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
