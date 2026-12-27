"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Artwork } from "@/lib/types";
import { resolveMediaPath } from "@/lib/utils";

/**
 * Accessible lightbox: arrow-key navigation, Escape to close, focus trap,
 * returns focus to the trigger on close. Lazy-loaded by the parent via
 * next/dynamic.
 */
export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: Artwork[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const open = index !== null;
  const item = open ? items[index] : null;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      const next = (index + dir + items.length) % items.length;
      onNavigate(next);
    },
    [index, items.length, onNavigate],
  );

  // Focus management + keyboard
  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Tab") {
        // Focus trap within dialog
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocused.current?.focus();
    };
  }, [open, onClose, go]);

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          key="lightbox"
          className="fixed inset-0 z-[90] flex flex-col bg-[var(--charcoal)]/97"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          ref={dialogRef}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 md:px-8">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold uppercase tracking-wide text-[var(--off-white)]">
                {item.title}
              </p>
              <p className="text-xs text-[var(--text-dim)]">
                {index! + 1} / {items.length}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="border border-[var(--border)] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[var(--off-white)] transition-colors hover:bg-[var(--off-white)] hover:text-[var(--charcoal)]"
              aria-label="Close lightbox (Escape)"
            >
              Close ✕
            </button>
          </div>

          {/* Image stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 md:p-10">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous artwork (Left arrow)"
              className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center border border-[var(--border)] bg-[var(--charcoal)]/70 text-xl text-[var(--off-white)] transition-colors hover:bg-[var(--off-white)] hover:text-[var(--charcoal)] md:left-6"
            >
              ←
            </button>

            <div
              className="relative max-h-full max-w-full"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            >
              <Image
                src={resolveMediaPath(item.imagePath, "artworks") || item.imagePath}
                alt={item.altText}
                width={item.width}
                height={item.height}
                className="max-h-[70vh] w-auto max-w-full object-contain"
                sizes="90vw"
                priority
              />
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next artwork (Right arrow)"
              className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center border border-[var(--border)] bg-[var(--charcoal)]/70 text-xl text-[var(--off-white)] transition-colors hover:bg-[var(--off-white)] hover:text-[var(--charcoal)] md:right-6"
            >
              →
            </button>
          </div>

          {/* Caption */}
          {item.description && (
            <div className="border-t border-[var(--border)] px-4 py-4 md:px-8">
              <p className="mx-auto max-w-prose text-sm text-[var(--text-muted)]">
                {item.description}
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
