"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "my-intro-seen";
const INTRO_MS = 3200; // under 3.5s

/**
 * Kinetic intro: layered name reveal + abstract shapes + a single selective
 * glitch. Skippable from the first frame; plays once per session
 * (sessionStorage). Never blocks first contentful paint — the page content is
 * rendered underneath and the intro is an overlay that auto-dismisses.
 * Disabled entirely for reduced-motion users.
 */
export function Intro({ onDone }: { onDone?: () => void }) {
  const reduce = useReducedMotion();
  // Start hidden; decide on mount to avoid SSR mismatch and to not block paint.
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const finish = useCallback(() => {
    setLeaving(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    // allow exit animation then unmount
    window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, reduce ? 0 : 500);
  }, [onDone, reduce]);

  useEffect(() => {
    if (reduce) return; // never show for reduced motion
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {}
    if (seen) return;

    setVisible(true);
    const t = window.setTimeout(finish, INTRO_MS);
    return () => window.clearTimeout(t);
  }, [finish, reduce]);

  // Lock scroll while intro is visible
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  if (!visible) return null;

  const letters = "MUSKAN".split("");
  const letters2 = "YADAV".split("");

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden bg-[var(--oxblood)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          role="dialog"
          aria-label="Intro animation"
          aria-modal="true"
        >
          {/* Layered abstract shapes */}
          <motion.div
            aria-hidden="true"
            className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[var(--wine)] opacity-70 blur-2xl"
            initial={{ scale: 0.4, x: -60 }}
            animate={{ scale: 1.1, x: 0 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -right-16 bottom-1/4 h-80 w-80 rotate-45 bg-[var(--burgundy)] opacity-50"
            initial={{ scale: 0.3, rotate: 0 }}
            animate={{ scale: 1, rotate: 45 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Distorting grid */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(var(--light-grey) 1px, transparent 1px), linear-gradient(90deg, var(--light-grey) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: [1, 1.04, 0.98, 1] }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />

          {/* Kinetic name */}
          <div className="relative z-10 text-center">
            <h1 className="display-type text-display-md text-[var(--off-white)] md:text-display-lg">
              <span className="block overflow-hidden">
                {letters.map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.05,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              <span className="block overflow-hidden text-[var(--light-grey)]">
                {letters2.map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 0.35 + i * 0.05,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Single selective glitch moment on the tagline */}
            <motion.p
              className="mt-6 text-xs uppercase tracking-[0.3em] text-[var(--light-grey)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.4, 1], x: [0, -3, 3, 0] }}
              transition={{ delay: 1.1, duration: 0.5, times: [0, 0.4, 0.6, 1] }}
            >
              part code · part canvas
            </motion.p>
          </div>

          {/* Skip control — visible from the first frame */}
          <button
            type="button"
            onClick={finish}
            className="absolute bottom-8 right-8 z-20 border border-[var(--light-grey)] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[var(--off-white)] transition-colors hover:bg-[var(--off-white)] hover:text-[var(--charcoal)]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
