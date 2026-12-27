import type { MotionPiece } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { MotionCard } from "@/components/MotionCard";

/**
 * Motion design section — distinct horizontal-scroll feel on desktop via a
 * two-column staggered layout. Previews are muted/looping and pause off-screen.
 */
export function Motion({ pieces }: { pieces: MotionPiece[] }) {
  return (
    <section
      id="motion"
      aria-labelledby="motion-heading"
      className="border-t border-[var(--border)] bg-[var(--oxblood)]/40 px-[var(--gutter)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-content">
        <div id="motion-heading">
          <SectionHeading
            index="04"
            title="Motion & Animation"
            kicker="Frames in movement"
          />
        </div>

        {pieces.length === 0 ? (
          <p className="border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-dim)]">
            No motion pieces published yet — clearly-labelled placeholders will
            appear here once files are supplied.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {pieces.map((piece, i) => (
              <div
                key={piece.id}
                className={i % 2 === 1 ? "md:mt-16" : ""}
              >
                <MotionCard piece={piece} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
