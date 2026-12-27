import type { SiteContent } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export function Contact({ content }: { content: SiteContent["contact"] }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border)] bg-[var(--bg)] px-[var(--gutter)] py-20 md:py-32"
    >
      <div className="mx-auto max-w-content">
        <div id="contact-heading">
          <SectionHeading
            index="07"
            title="Let's make something"
            kicker="Contact"
          />
        </div>

        <div className="grid gap-12 md:grid-cols-12">
          {/* Direct links */}
          <div className="md:col-span-5">
            <p className="max-w-prose text-base leading-relaxed text-[var(--text-muted)]">
              Have a project, a collaboration, or just want to say hello? Send a
              message or reach out directly.
            </p>

            <a
              href={`mailto:${content.email}`}
              className="mt-6 inline-block border-b border-[var(--accent-strong)] pb-1 font-display text-lg font-bold text-[var(--off-white)] transition-colors hover:text-[var(--accent-strong)]"
            >
              {content.email}
            </a>

            {content.socials.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-3" aria-label="Social links">
                {content.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border border-[var(--border)] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors hover:border-[var(--off-white)] hover:text-[var(--off-white)]"
                    >
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Form */}
          <div className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
