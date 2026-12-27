import type { SiteContent } from "@/lib/types";
import { RevealText } from "@/components/primitives/RevealText";

/**
 * Closing screen — a short final statement, a closing visual, and a
 * return-to-top control. Feels like an ending, not an afterthought.
 */
export function Closing({ content }: { content: SiteContent["closing"] }) {
  return (
    <footer
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--oxblood)] px-[var(--gutter)] py-24 md:py-36"
      aria-label="Closing"
    >
      {/* Closing visual — layered tonal blocks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -right-20 -top-20 h-64 w-64 rotate-12 bg-[var(--burgundy)] opacity-60" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[var(--wine)] opacity-50 blur-2xl" />
      </div>

      <div className="relative mx-auto flex max-w-content flex-col items-start gap-10">
        <RevealText
          as="p"
          text={content.statement}
          className="display-type max-w-3xl text-display-sm text-[var(--off-white)] md:text-display-md"
        />

        <div className="flex w-full flex-col items-start justify-between gap-8 border-t border-[var(--border)] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
            © {new Date().getFullYear()} Muskan Yadav — built with curiosity
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 border border-[var(--off-white)] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[var(--off-white)] transition-colors hover:bg-[var(--off-white)] hover:text-[var(--charcoal)]"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
