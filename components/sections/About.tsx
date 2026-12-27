import type { SiteContent } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { RevealText } from "@/components/primitives/RevealText";

/**
 * About — expressive, first-person. Complete without a portrait (the layout
 * leans on oversized type and a pull-quote rather than a photo).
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
          {/* Pull statement — oversized, offset */}
          <div className="md:col-span-5">
            <RevealText
              as="p"
              text={"Logic on one side.\nInstinct on the other.\nI live in the seam."}
              className="display-type text-statement text-[var(--off-white)]"
            />
            <div
              aria-hidden="true"
              className="mt-8 h-px w-24 bg-[var(--accent-strong)]"
            />
          </div>

          {/* Body copy */}
          <div className="space-y-6 md:col-span-6 md:col-start-7">
            {content.body.map((para, i) => (
              <RevealText
                key={i}
                as="p"
                text={para}
                delay={i * 0.05}
                className="max-w-prose text-base leading-relaxed text-[var(--text-muted)]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
