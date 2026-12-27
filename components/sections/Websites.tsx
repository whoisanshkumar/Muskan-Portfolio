import Image from "next/image";
import type { Website } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Tag } from "@/components/primitives/Tag";
import { resolveMediaPath } from "@/lib/utils";

/**
 * Website development — visual case-study cards (hero screenshot, role, stack,
 * live link). Alternating left/right layout so it reads differently from the
 * poster grid and the motion section.
 */
export function Websites({ websites }: { websites: Website[] }) {
  return (
    <section
      id="websites"
      aria-labelledby="websites-heading"
      className="border-t border-[var(--border)] px-[var(--gutter)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-content">
        <div id="websites-heading">
          <SectionHeading
            index="05"
            title="Website Development"
            kicker="Built & shipped"
          />
        </div>

        {websites.length === 0 ? (
          <p className="border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-dim)]">
            No website case studies published yet.
          </p>
        ) : (
          <div className="space-y-16 md:space-y-24">
            {websites.map((site, i) => {
              const flipped = i % 2 === 1;
              const hero = resolveMediaPath(site.heroImagePath, "websites");
              return (
                <article
                  key={site.id}
                  className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
                >
                  {/* Screenshot */}
                  <div
                    className={
                      flipped
                        ? "md:col-span-7 md:order-2"
                        : "md:col-span-7 md:order-1"
                    }
                  >
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block overflow-hidden border border-[var(--border)] bg-[var(--surface)]"
                      aria-label={`Visit live site: ${site.title} (opens in new tab)`}
                      data-cursor="hover"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        {hero ? (
                          <Image
                            src={hero}
                            alt={`${site.title} — homepage screenshot`}
                            fill
                            sizes="(max-width: 768px) 100vw, 58vw"
                            className="object-contain object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-[var(--wine)]">
                            <span className="font-display text-sm uppercase tracking-[0.2em] text-[var(--light-grey)]">
                              Screenshot coming soon
                            </span>
                          </div>
                        )}
                      </div>
                    </a>
                  </div>

                  {/* Copy */}
                  <div
                    className={
                      flipped
                        ? "md:col-span-5 md:order-1"
                        : "md:col-span-5 md:order-2"
                    }
                  >
                    <p className="text-[0.65rem] uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                      {site.role}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold uppercase leading-none tracking-tight text-[var(--off-white)] md:text-4xl">
                      {site.title}
                    </h3>
                    <p className="mt-4 max-w-prose text-sm leading-relaxed text-[var(--text-muted)]">
                      {site.summary}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                      {site.stack.map((tech) => (
                        <li key={tech}>
                          <Tag>{tech}</Tag>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 border-b border-[var(--accent-strong)] pb-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-[var(--off-white)] transition-colors hover:text-[var(--accent-strong)]"
                    >
                      Visit live site
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
