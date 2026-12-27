"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Desktop-only custom cursor: a small dot + trailing ring.
 * Disabled entirely on touch/coarse pointers and for reduced-motion users.
 * The native cursor remains visible (we don't hide it) so usability is never
 * compromised; this is a subtle additive layer.
 */
export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      setHovering(
        !!t?.closest("a, button, [data-cursor='hover']"),
      );
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [reduce]);

  if (!enabled || reduce) return null;

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      <motion.div
        className="absolute h-2 w-2 rounded-full bg-[var(--off-white)] mix-blend-difference"
        animate={{ x: pos.x - 4, y: pos.y - 4 }}
        transition={{ type: "spring", stiffness: 900, damping: 50, mass: 0.2 }}
      />
      <motion.div
        className="absolute rounded-full border border-[var(--off-white)] mix-blend-difference"
        animate={{
          x: pos.x - 18,
          y: pos.y - 18,
          width: hovering ? 56 : 36,
          height: hovering ? 56 : 36,
          opacity: hovering ? 0.9 : 0.45,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 24, mass: 0.6 }}
        style={{ marginLeft: hovering ? -10 : 0, marginTop: hovering ? -10 : 0 }}
      />
    </div>
  );
}
