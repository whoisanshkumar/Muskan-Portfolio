"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validations/contact";
import { createClient } from "@/lib/supabase/server";
import { simpleHash } from "@/lib/utils";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

// ── Simple in-memory rate limit: 5 submissions / hour / IP-hash ──
// Note: in-memory resets on cold start / across instances. For production at
// scale, move this to Supabase (a rate_limits table) or Vercel KV/Upstash.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimitKey(ip: string) {
  const salt = process.env.CONTACT_RATE_LIMIT_SECRET || "local-salt";
  return simpleHash(`${salt}:${ip}`);
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const rec = hits.get(key);
  if (!rec || now > rec.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  rec.count += 1;
  return rec.count > MAX_PER_WINDOW;
}

function clientIp(headerList: Headers): string {
  return (
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown"
  );
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    website: formData.get("website") ?? "",
  };

  // Validate with zod on the server (never trust the client).
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    // Honeypot filled → silently pretend success (don't tip off bots).
    if (parsed.error.issues.some((i) => i.path.includes("website"))) {
      return { status: "success", message: "Thanks — your message was sent." };
    }
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      (fieldErrors[field] ||= []).push(issue.message);
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const headerList = await headers();
  const key = rateLimitKey(clientIp(headerList));
  if (isRateLimited(key)) {
    return {
      status: "error",
      message: "Too many messages from this connection. Please try again later.",
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    // No backend configured (local dev without env). Log and report success
    // so the UI flow can be exercised; real submissions need Supabase env.
    console.warn(
      "[contact] Supabase not configured — message not persisted:",
      parsed.data.name,
    );
    return {
      status: "success",
      message: "Thanks — your message was received. (Demo mode: not persisted.)",
    };
  }

  const userAgentHash = simpleHash(headerList.get("user-agent") || "");

  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
    user_agent_hash: userAgentHash,
  });

  if (error) {
    console.error("[contact] insert failed:", error.message);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again.",
    };
  }

  return {
    status: "success",
    message: "Thanks — your message was sent. I'll get back to you soon.",
  };
}
