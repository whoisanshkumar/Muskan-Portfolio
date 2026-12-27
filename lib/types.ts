// Shared domain types. These mirror the Supabase schema defined in
// /supabase/migrations and the seed data in /lib/data/seed.json.

export type Category = {
  id: string;
  slug: string;
  name: string;
  isPublished: boolean;
  sortOrder: number;
};

export type Artwork = {
  id: string;
  categoryId: string;
  title: string;
  description: string | null;
  imagePath: string;
  width: number;
  height: number;
  altText: string;
  isPublished: boolean;
  sortOrder: number;
};

export type MotionPiece = {
  id: string;
  title: string;
  description: string | null;
  previewVideoPath: string | null;
  posterPath: string | null;
  fullVideoPath: string | null;
  durationSeconds: number | null;
  isPublished: boolean;
  sortOrder: number;
};

export type Website = {
  id: string;
  title: string;
  role: string;
  stack: string[];
  liveUrl: string;
  summary: string;
  heroImagePath: string | null;
  isPublished: boolean;
  sortOrder: number;
};

export type Tshirt = {
  id: string;
  title: string;
  frontImagePath: string | null;
  backImagePath: string | null;
  description: string | null;
  isPublished: boolean;
  sortOrder: number;
};

export type Skill = {
  id: string;
  category: string;
  name: string;
  description: string | null;
  sortOrder: number;
  isPublished: boolean;
};

// Site-level config pulled from the seed (about copy, hero, contact links).
export type SiteContent = {
  hero: {
    name: string;
    tagline: string;
    intro: string;
  };
  about: {
    heading: string;
    statement: string;
    body: string[];
  };
  contact: {
    email: string;
    socials: { label: string; href: string }[];
  };
  closing: {
    statement: string;
  };
};
