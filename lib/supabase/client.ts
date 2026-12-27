import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client. Uses the public anon key only.
 * Row Level Security governs what anonymous clients can read/write.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    // Returning null lets callers fall back to local seed data.
    return null;
  }
  return createBrowserClient(url, anonKey);
}
