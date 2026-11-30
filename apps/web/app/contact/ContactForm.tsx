"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";

const TOPICS = [
  "General question",
  "Report a broken or missing character",
  "Suggest a feature or symbol",
  "Privacy request",
  "Advertising or partnership",
  "Copyright or legal",
];

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors hover:border-border-hover focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

/**
 * The site has no backend, so the form builds a pre-filled email and hands it to the visitor's mail
 * app. Nothing is sent or stored by us until they press send there.
 */
export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? TOPICS[0]);
    const message = String(data.get("message") ?? "").trim();

    const subject = `[CopyPaste Unicode] ${topic}`;
    const body = `${message}\n\n—\nName: ${name}\nReply to: ${from}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-describedby="contact-form-note">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-foreground">Your name</span>
          <input name="name" type="text" required autoComplete="name" maxLength={100} className={fieldClass} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-foreground">Your email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-foreground">Topic</span>
        <select name="topic" className={fieldClass} defaultValue={TOPICS[0]}>
          {TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-foreground">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          maxLength={3000}
          placeholder="Tell us what you need. If a character isn't copying correctly, include the page link and your device or browser."
          className={`${fieldClass} resize-y`}
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
        >
          <Send size={16} />
          Send message
        </button>
        <p id="contact-form-note" className="text-xs leading-relaxed text-muted-foreground">
          This opens your email app with your message ready to send to{" "}
          <a href={`mailto:${email}`} className="font-medium text-accent-text underline underline-offset-2">
            {email}
          </a>
          .
        </p>
      </div>

      {opened && (
        <p role="status" className="flex items-start gap-2 rounded-lg border border-primary/30 bg-accent-soft px-3 py-2.5 text-sm text-accent-text">
          <Mail size={16} className="mt-0.5 shrink-0" />
          <span>
            Your email app should now be open with the message filled in. If nothing happened, copy our
            address above and email us directly.
          </span>
        </p>
      )}
    </form>
  );
}
