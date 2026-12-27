"use client";

import { useState } from "react";
import type { Skill } from "@/lib/types";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { cn } from "@/lib/utils";

/**
 * Skills & tools — typography-based categorised clusters (no progress bars).
 * Descriptions are revealed on hover AND on focus/tap (button toggles), so the
 * layout works without hover on touch devices and via keyboard.
 */
export function Skills({ skills }: { skills: Skill[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Group by category, preserving order
  const groups = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});
  const categories = Object.keys(groups);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border)] bg-[var(--surface)] px-[var(--gutter)] py-20 md:py-32"
    >
      <div className="mx-auto max-w-content">
        <div id="skills-heading">
          <SectionHeading
            index="02"
            title="Skills & Tools"
            kicker="What I work with"
          />
        </div>

        <div className="space-y-14">
          {categories.map((cat) => (
            <div key={cat} className="grid gap-6 md:grid-cols-12">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent-strong)] md:col-span-3">
                {cat}
              </h3>

              <ul className="flex flex-wrap gap-x-8 gap-y-4 md:col-span-9">
                {groups[cat].map((skill) => {
                  const isActive = activeId === skill.id;
                  return (
                    <li key={skill.id} className="relative">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveId(isActive ? null : skill.id)
                        }
                        onMouseEnter={() => setActiveId(skill.id)}
                        onMouseLeave={() =>
                          setActiveId((cur) => (cur === skill.id ? null : cur))
                        }
                        onFocus={() => setActiveId(skill.id)}
                        onBlur={() =>
                          setActiveId((cur) => (cur === skill.id ? null : cur))
                        }
                        aria-expanded={isActive}
                        className={cn(
                          "group text-left font-display text-2xl font-bold uppercase leading-none tracking-tight transition-colors duration-300 md:text-4xl",
                          isActive
                            ? "text-[var(--off-white)]"
                            : "text-[var(--mid-grey)] hover:text-[var(--light-grey)]",
                        )}
                      >
                        {skill.name}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "ml-1 inline-block align-super text-xs text-[var(--accent-strong)] transition-opacity",
                            isActive ? "opacity-100" : "opacity-0",
                          )}
                        >
                          *
                        </span>
                      </button>

                      {/* Description — shown on hover/focus/tap */}
                      <div
                        className={cn(
                          "mt-2 max-w-xs text-xs leading-relaxed text-[var(--text-muted)] transition-opacity duration-300",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                        aria-hidden={!isActive}
                      >
                        {skill.description || "—"}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 text-xs text-[var(--text-dim)]">
          * Hover, focus or tap a skill to read more. Skills are edited in
          Supabase and update without a redeploy.
        </p>
      </div>
    </section>
  );
}
