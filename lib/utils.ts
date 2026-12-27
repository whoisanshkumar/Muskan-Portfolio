import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names with conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Resolve a media path from Supabase Storage or a local public path. */
export function resolveMediaPath(
  path: string | null | undefined,
  bucket = "media",
): string | null {
  if (!path) return null;
  // Already an absolute/relative URL or path we can use directly.
  if (path.startsWith("/") || path.startsWith("http")) return path;
  // Otherwise treat as a Supabase Storage object key.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return path;
  return `${url}/storage/v1/object/public/${bucket}/${path}`;
}

/** Stable, non-cryptographic hash for lightweight rate limiting / anon keys. */
export function simpleHash(input: string): string {
  let h = 5381;
  for (let i = 0; i < input.length; i++) {
    h = (h * 33) ^ input.charCodeAt(i);
  }
  return (h >>> 0).toString(16);
}
