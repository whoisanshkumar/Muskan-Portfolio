import { cn } from "@/lib/utils";

/**
 * Section heading with an index number, a display-type title and an optional
 * kicker. Asymmetrical by default — number sits in the left gutter.
 */
export function SectionHeading({
  index,
  title,
  kicker,
  align = "left",
  className,
}: {
  index?: string;
  title: string;
  kicker?: string;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <header
      className={cn(
        "mb-10 flex flex-col gap-3 md:mb-16",
        align === "right" && "md:items-end md:text-right",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-baseline gap-4",
          align === "right" && "md:flex-row-reverse",
        )}
      >
        {index && (
          <span
            aria-hidden="true"
            className="font-display text-sm font-bold text-[var(--accent-strong)] tracking-widest"
          >
            {index}
          </span>
        )}
        <span
          aria-hidden="true"
          className="h-px w-10 bg-[var(--border)] md:w-16"
        />
        {kicker && (
          <span className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-dim)]">
            {kicker}
          </span>
        )}
      </div>
      <h2 className="display-type text-display-sm text-[var(--text)] md:text-display-md">
        {title}
      </h2>
    </header>
  );
}
