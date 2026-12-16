"use client";

import { useEffect, useRef, useState } from "react";

type Status = { kind: "idle" | "sending" | "success" | "error"; message: string };

const fieldClass =
  "mt-2 block min-h-12 w-full rounded-xl border border-paper/25 bg-ink px-4 py-3 text-base text-paper placeholder:text-paper/40 " +
  "user-invalid:border-[#ff8a80] user-invalid:bg-[#2a1716] user-valid:border-paper/50";

const errorClass = "mt-2 hidden text-sm text-[#ff8a80] peer-user-invalid:block";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  // Keep aria-invalid and aria-describedby in step with :user-invalid.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const sync = (el: EventTarget | null) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
      const errorId = el.dataset.error;
      let invalid: boolean;
      try {
        invalid = el.matches(":user-invalid");
      } catch {
        invalid = !el.validity.valid; // Very old browsers
      }
      el.setAttribute("aria-invalid", String(invalid));
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && id !== errorId);
      if (invalid) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const onEvent = (e: Event) => sync(e.target);
    form.querySelectorAll("input, textarea").forEach((el) => sync(el));
    form.addEventListener("blur", onEvent, true);
    form.addEventListener("input", onEvent);
    form.addEventListener("invalid", onEvent, true);
    return () => {
      form.removeEventListener("blur", onEvent, true);
      form.removeEventListener("input", onEvent);
      form.removeEventListener("invalid", onEvent, true);
    };
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ kind: "sending", message: "Sending your message…" });

    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form) });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again or email us directly.");
      form.reset();
      setStatus({ kind: "success", message: "Thanks! Your message is on its way. We'll be in touch soon." });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <form
      ref={formRef}
      action="/api/contact"
      method="POST"
      onSubmit={onSubmit}
      aria-labelledby="contact-form-title"
      className="rounded-3xl border border-paper/12 bg-ink-soft p-6 sm:p-10"
    >
      <h3 id="contact-form-title" className="font-display text-2xl">Send us a message</h3>
      <p className="mt-2 text-sm text-paper/70">
        Fields marked <span aria-hidden="true">*</span><span className="visually-hidden">with an asterisk</span> are required.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">Full name <span aria-hidden="true" className="text-ember">*</span></label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} data-error="name-error" className={`peer ${fieldClass}`} />
          <p id="name-error" className={errorClass}>Error: Please enter your name.</p>
        </div>

        <div>
          <label htmlFor="organisation" className="font-medium">Organisation</label>
          <input id="organisation" name="organisation" type="text" autoComplete="organization" maxLength={120} className={fieldClass} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="font-medium">Email <span aria-hidden="true" className="text-ember">*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            maxLength={200}
            data-error="email-error"
            className={`peer ${fieldClass}`}
          />
          <p id="email-error" className={errorClass}>Error: Enter an email address in the format you@example.com.</p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="font-medium">How can we help? <span aria-hidden="true" className="text-ember">*</span></label>
          <textarea id="message" name="message" rows={5} required minLength={10} maxLength={3000} data-error="message-error" className={`peer ${fieldClass}`} />
          <p id="message-error" className={errorClass}>Error: Please write a message of at least 10 characters.</p>
        </div>

        {/* Honeypot: hidden from people and assistive tech, catches bots */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="company_website">Leave this empty</label>
          <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="inline-flex min-h-12 items-center rounded-full bg-ember px-7 font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className={status.kind === "error" ? "text-[#ff8a80]" : "text-paper/80"}>
          {status.message}
        </p>
      </div>
    </form>
  );
}
