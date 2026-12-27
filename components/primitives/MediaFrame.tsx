import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Media frame that preserves the artwork's intrinsic aspect ratio.
 * Uses next/image with responsive sizes + lazy loading. The wrapper sets
 * aspect-ratio from width/height so there is no layout shift (CLS).
 */
export function MediaFrame({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
  priority = false,
  imgClassName,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
  imgClassName?: string;
}) {
  const ratio = width && height ? width / height : 1;

  return (
    <div
      className={cn("relative w-full overflow-hidden bg-[var(--surface)]", className)}
      style={{ aspectRatio: `${ratio}` }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imgClassName)}
      />
    </div>
  );
}
