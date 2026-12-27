"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { contactSchema } from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "w-full border border-[var(--border)] bg-[var(--charcoal)] px-4 py-3 text-sm text-[var(--off-white)] placeholder:text-[var(--text-dim)] transition-colors focus:border-[var(--accent-strong)]";

/**
 * Contact form — validates on the client (zod) and again on the server via a
 * Server Action. Includes a honeypot field. Success/error states are announced
 * to screen readers via an aria-live region.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Reset the form on success and move focus to the status message.
  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      statusRef.current?.focus();
    }
  }, [state]);

  // Client-side validation before submit (progressive enhancement).
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
      website: fd.get("website") ?? "",
    });
    if (!parsed.success) {
      // Let the server action surface field errors; just prevent empty submits
      // for the common case so users get instant feedback.
      const firstIssue = parsed.error.issues[0];
      if (firstIssue && firstIssue.path[0] !== "website") {
        // Allow submit to proceed so server returns structured errors; but if
        // JS validation already knows it's invalid we can block for speed.
        e.preventDefault();
        const field = String(firstIssue.path[0]);
        const el = formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`);
        el?.focus();
        if (statusRef.current) {
          statusRef.current.textContent = firstIssue.message;
        }
      }
    }
  }

  const fieldError = (name: string) => state.fieldErrors?.[name]?.[0];

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
    >
      <div>
        <label
          htmlFor="contact-name"
          className="mb-2 block text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className={cn(inputClass, fieldError("name") && "border-red-400")}
          aria-invalid={Boolean(fieldError("name"))}
          aria-describedby={fieldError("name") ? "err-name" : undefined}
          placeholder="Your name"
        />
        {fieldError("name") && (
          <p id="err-name" className="mt-1 text-xs text-red-300">
            {fieldError("name")}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-2 block text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={cn(inputClass, fieldError("email") && "border-red-400")}
          aria-invalid={Boolean(fieldError("email"))}
          aria-describedby={fieldError("email") ? "err-email" : undefined}
          placeholder="you@example.com"
        />
        {fieldError("email") && (
          <p id="err-email" className="mt-1 text-xs text-red-300">
            {fieldError("email")}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          className={cn(inputClass, "resize-y", fieldError("message") && "border-red-400")}
          aria-invalid={Boolean(fieldError("message"))}
          aria-describedby={fieldError("message") ? "err-message" : undefined}
          placeholder="Tell me about your project or idea…"
        />
        {fieldError("message") && (
          <p id="err-message" className="mt-1 text-xs text-red-300">
            {fieldError("message")}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from humans, attractive to bots */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className={cn(
          "inline-flex items-center gap-2 border border-[var(--off-white)] px-6 py-3",
          "font-display text-sm font-bold uppercase tracking-[0.12em]",
          "text-[var(--off-white)] transition-colors",
          "hover:bg-[var(--off-white)] hover:text-[var(--charcoal)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        {pending ? "Sending…" : "Send message"}
      </button>

      {/* Screen-reader + visual status region */}
      <div
        ref={statusRef}
        role="status"
        aria-live="polite"
        tabIndex={-1}
        className={cn(
          "min-h-[1.5rem] text-sm outline-none",
          state.status === "success" && "text-green-300",
          state.status === "error" && "text-red-300",
        )}
      >
        {state.message}
      </div>
    </form>
  );
}
