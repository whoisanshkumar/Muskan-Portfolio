"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import type { Artwork, Category } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Tag } from "@/components/primitives/Tag";
import { cn, resolveMediaPath } from "@/lib/utils";

// Lazy-load the lightbox so it isn't in the initial homepage bundle.
const Lightbox = dynamic(
  () => import("@/components/Lightbox").then((m) => m.Lightbox),
  { ssr: false },
);

/**
 * Poster / graphic-design gallery. Asymmetrical grid with varied proportions
 * (original aspect ratio preserved). Hover/tap reveals title + category;
 * click opens the accessible lightbox.
 */
export function Posters({
  artworks,
  categories,
}: {
  artworks: Artwork[];
  categories: Category[];
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const catName = (id: string) =>
    categories.find((c) => c.id === id)?.name ?? "Graphic Design";

  // Asymmetrical column spans cycling across a 12-col grid on desktop.
  const spans = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-6",
    "md:col-span-6",
  ];

  return (
    <section
      id="posters"
      aria-labelledby="posters-heading"
      className="px-[var(--gutter)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-content">
        <div id="posters-heading">
          <SectionHeading
            index="03"
            title="Posters & Graphic Design"
            kicker="Selected print work"
          />
        </div>

        {artworks.length === 0 ? (
          <p className="border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-dim)]">
            No poster works published yet — check back soon.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            {artworks.map((art, i) => (
              <li
                key={art.id}
                className={cn("group relative", spans[i % spans.length])}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="block w-full text-left"
                  aria-label={`Open ${art.title} in full-size viewer`}
                  data-cursor="hover"
                >
                  <div
                    className="relative w-full overflow-hidden bg-[var(--surface)]"
                    style={{ aspectRatio: `${art.width} / ${art.height}` }}
                  >
                    <Image
                      src={
                        resolveMediaPath(art.imagePath, "artworks") ||
                        art.imagePath
                      }
                      alt={art.altText}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    />

                    {/* Hover/tap overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[var(--charcoal)]/95 via-[var(--charcoal)]/40 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                      <p className="font-display text-lg font-bold uppercase leading-tight text-[var(--off-white)]">
                        {art.title}
                      </p>
                      <div className="mt-2">
                        <Tag>{catName(art.categoryId)}</Tag>
                      </div>
                    </div>
                  </div>

                  {/* Always-visible caption below (works without hover) */}
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <p className="font-display text-sm font-bold uppercase tracking-wide text-[var(--off-white)]">
                      {art.title}
                    </p>
                    <p className="shrink-0 text-[0.65rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                      {catName(art.categoryId)}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Lightbox
        items={artworks}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
