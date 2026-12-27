"use client";

import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";

/**
 * Line-by-line reveal that treats animation as progressive enhancement.
 * Content is visible in the server-rendered HTML and remains visible if JS or
 * IntersectionObserver fails. Reduced-motion users always get static text.
 */
export function RevealText({
  text,
  className,
  as: Tag = "p",
  delay = 0,
  stagger = 0.08,
}: {
  text: string;
  className?: string;
  as?: "p" | "h1" | "h2" | "h3" | "span";
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const lines = text.split("\n");
  const StaticTag = Tag as any;

  if (reduce) {
    return (
      <StaticTag className={className}>
        {lines.map((line, index) => (
          <span key={index} className="block">
            {line}
          </span>
        ))}
      </StaticTag>
    );
  }

  return (
    <StaticTag
      className={clsx("overflow-hidden", className)}
      aria-label={text}
      data-reveal-text
    >
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden" aria-hidden="true">
          <motion.span
            className="block will-change-transform"
            // Start visible in SSR/no-JS. The keyframes only play when the
            // line enters the viewport; failure never leaves text hidden.
            initial={{ y: 0, opacity: 1 }}
            whileInView={{ y: ["110%", "0%"], opacity: [0.001, 1] }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 0.7,
              delay: delay + index * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line || "\u00A0"}
          </motion.span>
        </span>
      ))}
    </StaticTag>
  );
}
