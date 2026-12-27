"use client";

import { useState } from "react";
import Image from "next/image";
import type { Tshirt } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { cn, resolveMediaPath } from "@/lib/utils";

/**
 * T-shirt designs — mockup-style presentation, visually distinct from posters.
 * Each design is presented on a "garment" silhouette with a Front/Back toggle
 * (keyboard accessible) where both sides are supplied.
 */
export function Tshirts({ tshirts }: { tshirts: Tshirt[] }) {
  return (
    <section
      id="tshirts"
      aria-labelledby="tshirts-heading"
      className="border-t border-[var(--border)] bg-[var(--surface)] px-[var(--gutter)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-content">
        <div id="tshirts-heading">
          <SectionHeading
            index="06"
            title="T-shirt Designs"
            kicker="Wearable graphics"
          />
        </div>

        {tshirts.length === 0 ? (
          <p className="border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-dim)]">
            No t-shirt designs published yet.
          </p>
        ) : (
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {tshirts.map((tee) => (
              <li key={tee.id}>
                <TshirtCard tee={tee} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function TshirtCard({ tee }: { tee: Tshirt }) {
  const hasBack = Boolean(tee.backImagePath);
  const [side, setSide] = useState<"front" | "back">("front");

  const front = resolveMediaPath(tee.frontImagePath, "tshirts");
  const back = resolveMediaPath(tee.backImagePath, "tshirts");
  const shown = side === "back" && hasBack ? back : front;

  return (
    <article className="group">
      {/* Garment stage */}
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--dark-grey)] p-6">
        {/* subtle hanger / rail line for mockup feel */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-6 h-px w-24 -translate-x-1/2 bg-[var(--mid-grey)]"
        />
        {shown ? (
          <div className="relative h-full w-full">
            <Image
              src={shown}
              alt={`${tee.title} — ${side} design`}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-contain transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-xs uppercase tracking-[0.2em] text-[var(--text-dim)]">
              Mockup coming soon
            </span>
          </div>
        )}
      </div>

      {/* Front/Back toggle */}
      {hasBack && (
        <div
          className="mt-4 inline-flex border border-[var(--border)]"
          role="group"
          aria-label={`${tee.title} view`}
        >
          {(["front", "back"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSide(s)}
              aria-pressed={side === s}
              className={cn(
                "px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors",
                side === s
                  ? "bg-[var(--off-white)] text-[var(--charcoal)]"
                  : "text-[var(--text-muted)] hover:text-[var(--off-white)]",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <h3 className="mt-4 font-display text-lg font-bold uppercase leading-tight text-[var(--off-white)]">
        {tee.title}
      </h3>
      {tee.description && (
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          {tee.description}
        </p>
      )}
    </article>
  );
}
