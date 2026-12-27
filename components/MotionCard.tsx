"use client";

import { useEffect, useRef, useState } from "react";
import type { MotionPiece } from "@/lib/types";
import { Tag } from "@/components/primitives/Tag";
import { cn, resolveMediaPath } from "@/lib/utils";

/**
 * A single motion piece card.
 * - Muted looping preview that pauses off-screen (IntersectionObserver).
 * - Shows the poster frame instead when the user prefers reduced motion or
 *   has data-saver enabled.
 * - Never autoplays with sound. Click opens a full player with native controls.
 * - Clearly labelled placeholder when no video is supplied.
 */
export function MotionCard({ piece }: { piece: MotionPiece }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldPlay, setShouldPlay] = useState(false);
  const [inView, setInView] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);

  const poster = resolveMediaPath(piece.posterPath, "motion");
  const preview = resolveMediaPath(piece.previewVideoPath, "motion");
  const full = resolveMediaPath(piece.fullVideoPath, "motion");
  const hasVideo = Boolean(preview || full);

  // Decide whether previews may play (respect reduced motion + data saver).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as any).connection;
    const saveData = Boolean(conn?.saveData);
    const slow = conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g";
    setShouldPlay(!reduce && !saveData && !slow && hasVideo);
  }, [hasVideo]);

  // Pause previews when off-screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (shouldPlay && inView && !playerOpen) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [shouldPlay, inView, playerOpen]);

  return (
    <article
      ref={containerRef}
      className="group relative border border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        {hasVideo && shouldPlay ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="none"
            poster={poster || undefined}
            aria-label={`${piece.title} preview (muted, looping)`}
          >
            {preview && <source src={preview} type="video/mp4" />}
          </video>
        ) : (
          // Poster frame fallback (reduced motion / data saver / no video)
          <div className="relative h-full w-full">
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt={`${piece.title} poster frame`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[var(--oxblood)]">
                <span className="font-display text-sm uppercase tracking-[0.2em] text-[var(--light-grey)]">
                  No preview
                </span>
              </div>
            )}
            {/* Play affordance */}
            {hasVideo && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--off-white)] bg-[var(--charcoal)]/60 text-2xl text-[var(--off-white)]">
                  ▶
                </span>
              </div>
            )}
          </div>
        )}

        {!hasVideo && (
          <div className="absolute left-3 top-3">
            <Tag>Placeholder — video coming soon</Tag>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold uppercase leading-tight text-[var(--off-white)]">
            {piece.title}
          </h3>
          {piece.description && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {piece.description}
            </p>
          )}
          {piece.durationSeconds != null && (
            <p className="mt-2 text-xs text-[var(--text-dim)]">
              {Math.floor(piece.durationSeconds / 60)}:
              {String(piece.durationSeconds % 60).padStart(2, "0")} min
            </p>
          )}
        </div>

        {hasVideo && (
          <button
            type="button"
            onClick={() => setPlayerOpen(true)}
            className={cn(
              "shrink-0 border border-[var(--off-white)] px-4 py-2 text-xs uppercase tracking-[0.14em]",
              "text-[var(--off-white)] transition-colors hover:bg-[var(--off-white)] hover:text-[var(--charcoal)]",
            )}
            aria-label={`Play ${piece.title} with sound`}
          >
            Play
          </button>
        )}
      </div>

      {/* Full player with native controls (only mounted on demand) */}
      {playerOpen && full && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[var(--charcoal)]/97 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${piece.title} player`}
          onClick={() => setPlayerOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPlayerOpen(false)}
              className="absolute -top-12 right-0 border border-[var(--border)] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[var(--off-white)] hover:bg-[var(--off-white)] hover:text-[var(--charcoal)]"
              aria-label="Close player"
              autoFocus
            >
              Close ✕
            </button>
            <video
              className="w-full"
              controls
              autoPlay
              playsInline
              poster={poster || undefined}
              src={full}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </article>
  );
}
