import "server-only";

import { createClient } from "@/lib/supabase/server";
import seed from "@/lib/data/seed.json";
import type {
  Artwork,
  Category,
  MotionPiece,
  SiteContent,
  Skill,
  Tshirt,
  Website,
} from "@/lib/types";

// ── Local seed (used when no live Supabase project is configured) ──
const local = seed as unknown as {
  site: SiteContent;
  skills: Skill[];
  categories: Category[];
  artworks: Artwork[];
  motionPieces: MotionPiece[];
  websites: Website[];
  tshirts: Tshirt[];
};

function published<T extends { isPublished?: boolean }>(rows: T[]): T[] {
  return rows.filter((r) => r.isPublished !== false);
}

function bySort<T extends { sortOrder?: number }>(rows: T[]): T[] {
  return [...rows].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

// ── Site-level copy (kept in seed; no DB table per schema) ──
export async function getSiteContent(): Promise<SiteContent> {
  return local.site;
}

// ── Skills ──
export async function getSkills(): Promise<Skill[]> {
  const supabase = await createClient();
  if (!supabase) return bySort(published(local.skills));

  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return bySort(published(local.skills));
  return data.map(rowToSkill);
}

// ── Categories ──
export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  if (!supabase) return bySort(published(local.categories));

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return bySort(published(local.categories));
  return data.map(rowToCategory);
}

// ── Artworks (posters / graphic design) ──
export async function getArtworks(): Promise<Artwork[]> {
  const supabase = await createClient();
  if (!supabase) return bySort(published(local.artworks));

  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return bySort(published(local.artworks));
  return data.map(rowToArtwork);
}

// ── Motion pieces ──
export async function getMotionPieces(): Promise<MotionPiece[]> {
  const supabase = await createClient();
  if (!supabase) return bySort(published(local.motionPieces));

  const { data, error } = await supabase
    .from("motion_pieces")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return bySort(published(local.motionPieces));
  return data.map(rowToMotion);
}

// ── Websites ──
export async function getWebsites(): Promise<Website[]> {
  const supabase = await createClient();
  if (!supabase) return bySort(published(local.websites));

  const { data, error } = await supabase
    .from("websites")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return bySort(published(local.websites));
  return data.map(rowToWebsite);
}

// ── T-shirts ──
export async function getTshirts(): Promise<Tshirt[]> {
  const supabase = await createClient();
  if (!supabase) return bySort(published(local.tshirts));

  const { data, error } = await supabase
    .from("tshirts")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return bySort(published(local.tshirts));
  return data.map(rowToTshirt);
}

// ── Row mappers (snake_case DB → camelCase types) ──
function rowToSkill(r: any): Skill {
  return {
    id: r.id,
    category: r.category,
    name: r.name,
    description: r.description ?? null,
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  };
}
function rowToCategory(r: any): Category {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    isPublished: r.is_published ?? false,
    sortOrder: r.sort_order,
  };
}
function rowToArtwork(r: any): Artwork {
  return {
    id: r.id,
    categoryId: r.category_id,
    title: r.title,
    description: r.description ?? null,
    imagePath: r.image_path,
    width: r.width,
    height: r.height,
    altText: r.alt_text,
    isPublished: r.is_published,
    sortOrder: r.sort_order,
  };
}
function rowToMotion(r: any): MotionPiece {
  return {
    id: r.id,
    title: r.title,
    description: r.description ?? null,
    previewVideoPath: r.preview_video_path ?? null,
    posterPath: r.poster_path ?? null,
    fullVideoPath: r.full_video_path ?? null,
    durationSeconds: r.duration_seconds ?? null,
    isPublished: r.is_published,
    sortOrder: r.sort_order,
  };
}
function rowToWebsite(r: any): Website {
  return {
    id: r.id,
    title: r.title,
    role: r.role,
    stack: r.stack ?? [],
    liveUrl: r.live_url,
    summary: r.summary,
    heroImagePath: r.hero_image_path ?? null,
    isPublished: r.is_published,
    sortOrder: r.sort_order,
  };
}
function rowToTshirt(r: any): Tshirt {
  return {
    id: r.id,
    title: r.title,
    frontImagePath: r.front_image_path ?? null,
    backImagePath: r.back_image_path ?? null,
    description: r.description ?? null,
    isPublished: r.is_published,
    sortOrder: r.sort_order,
  };
}
