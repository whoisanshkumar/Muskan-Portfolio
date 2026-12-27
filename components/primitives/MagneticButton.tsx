"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A button/link that gently translates toward the cursor on desktop.
 * Disabled for reduced-motion and coarse pointers. Renders a real <a> or
 * <button> so it stays keyboard-accessible and works without JS.
 */
export function MagneticButton({
  href,
  children,
  className,
  onClick,
  type = "button",
  ariaLabel,
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const strength = 0.25;

  function handleMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * strength, y: y * strength });
  }

  function handleLeave() {
    setPos({ x: 0, y: 0 });
  }

  const inner = (
    <span
      className={cn(
        "relative inline-flex items-center justify-center gap-2 border border-[var(--off-white)] px-6 py-3",
        "font-display text-sm font-bold uppercase tracking-[0.12em]",
        "text-[var(--off-white)] transition-colors duration-300",
        "hover:bg-[var(--off-white)] hover:text-[var(--charcoal)]",
        className,
      )}
    >
      {children}
    </span>
  );

  const content = href ? (
    <a href={href} aria-label={ariaLabel} onClick={onClick}>
      {inner}
    </a>
  ) : (
    <button type={type} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  );

  if (reduce) return <div className="inline-block">{content}</div>;

  return (
    <div
      ref={ref}
      className="inline-block"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 200, damping: 18, mass: 0.4 }}
      >
        {content}
      </motion.div>
    </div>
  );
}
