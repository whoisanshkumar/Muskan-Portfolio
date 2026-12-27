"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SiteContent } from "@/lib/types";
import { MagneticButton } from "@/components/primitives/MagneticButton";

/**
 * Typography-led, asymmetrical hero. Works at 375px and 1440px.
 * Fully rendered without JS/animations (content is in the DOM; motion only
 * enhances). Respects reduced motion.
 */
export function Hero({ content }: { content: SiteContent["hero"] }) {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: 40, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-[var(--gutter)] pb-16 pt-[calc(var(--nav-h)+2rem)]"
    >
      {/* Background tonal blocks for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute right-0 top-0 h-[60vh] w-[38vw] bg-[var(--oxblood)] opacity-60" />
        <div className="absolute bottom-0 left-0 h-[30vh] w-[52vw] bg-[var(--wine)] opacity-30" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(var(--light-grey) 1px, transparent 1px), linear-gradient(90deg, var(--light-grey) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-content">
        {/* Eyebrow */}
        <motion.p
          {...rise(0.1)}
          className="mb-6 text-[0.7rem] uppercase tracking-[0.32em] text-[var(--accent-strong)]"
        >
          Portfolio — {new Date().getFullYear()}
        </motion.p>

        {/* Name — oversized, clipped lines */}
        <h1 className="display-type text-display-lg text-[var(--off-white)]">
          <span className="block overflow-hidden">
            <motion.span className="block" {...rise(0.15)}>
              MUSKAN
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block text-[var(--light-grey)] md:pl-[12vw]"
              {...rise(0.28)}
            >
              YADAV
            </motion.span>
          </span>
        </h1>

        {/* Tagline + intro, asymmetrical two-column on desktop */}
        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <motion.p
            {...rise(0.4)}
            className="font-display text-statement font-bold leading-tight text-[var(--off-white)] md:col-span-6"
          >
            {content.tagline}
          </motion.p>

          <div className="md:col-span-5 md:col-start-8">
            <motion.p
              {...rise(0.5)}
              className="max-w-prose text-sm leading-relaxed text-[var(--text-muted)] md:text-base"
            >
              {content.intro}
            </motion.p>
            <motion.div {...rise(0.6)} className="mt-8">
              <MagneticButton href="#work" ariaLabel="Explore the work">
                Explore the work
                <span aria-hidden="true">↓</span>
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        {...rise(0.8)}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-[var(--text-dim)]">
          Scroll
        </span>
        <span className="h-10 w-px bg-[var(--text-dim)]" />
      </motion.div>
    </section>
  );
}
