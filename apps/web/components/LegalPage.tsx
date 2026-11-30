import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { LEGAL_UPDATED } from "@/lib/site";

/** The four trust pages, in the order they appear in the footer. */
export const LEGAL_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;

/** Shared shell for About, Contact, Privacy Policy and Terms: breadcrumb, hero card, prose body. */
export function LegalPage({
  path,
  title,
  intro,
  showUpdated = true,
  children,
}: {
  path: (typeof LEGAL_LINKS)[number]["href"];
  title: string;
  intro: ReactNode;
  showUpdated?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground font-medium">{title}</span>
      </nav>

      <header className="category-hero mt-5 mb-8 rounded-2xl border border-border bg-card px-5 py-5 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{intro}</p>
        {showUpdated && (
          <p className="mt-3 text-xs text-muted-foreground">
            Last updated: <time dateTime={LEGAL_UPDATED.iso}>{LEGAL_UPDATED.label}</time>
          </p>
        )}
      </header>

      <div className="legal-prose">{children}</div>

      <nav aria-label="Legal and site information" className="mt-12 border-t border-border pt-6">
        <ul className="flex flex-wrap gap-2 text-sm">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={link.href === path ? "page" : undefined}
                className="inline-flex min-h-9 items-center rounded-lg border border-border px-3 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground aria-[current=page]:border-primary/40 aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** External link that opens in a new tab. */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
