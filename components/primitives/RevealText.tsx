"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Line-by-line clip reveal. Splits text into lines (by \n or by words wrapped)
 * and reveals each with a clip-path + translate. Falls back to plain text when
 * the user prefers reduced motion, and content is always present in the DOM
 * (no-JS / animations-off still shows the text).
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
  const MotionTag = motion.create
    ? (motion.create as any)(Tag)
    : (motion as any)[Tag];

  // Reduced motion: render statically, no animation wrappers.
  if (reduce) {
    const StaticTag = Tag as any;
    return (
      <StaticTag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </StaticTag>
    );
  }

  return (
    <MotionTag className={cn("overflow-hidden", className)} aria-label={text}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden" aria-hidden="true">
          <motion.span
            className="block will-change-transform"
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: 0.7,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line || "\u00A0"}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
