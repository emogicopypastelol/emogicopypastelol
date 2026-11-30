import type { Metadata } from "next";

/**
 * Canonical origin for every absolute URL (canonical, sitemap, robots, JSON-LD, OG). No trailing slash.
 * Set NEXT_PUBLIC_SITE_URL in Vercel when the site moves to its own domain; the fallback is the
 * production host that serves the site today.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://emogicopypastelol-dldo.vercel.app").replace(/\/+$/, "");
/** "example.com": shown as the site address on OG images. */
export const SITE_HOST = new URL(SITE_URL).host;
export const SITE_NAME = "CopyPaste Unicode";

/**
 * Public support address shown on Contact, Privacy and Terms. Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel
 * to a real, monitored inbox before applying for AdSense; the fallback is only a placeholder.
 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@yourdomain.com";

/** "Last updated" date for the About, Contact, Privacy Policy and Terms pages. */
export const LEGAL_UPDATED = { iso: "2026-11-30", label: "November 30, 2026" };

/**
 * Metadata for an indexable page. Next replaces a parent's `openGraph` and `twitter` objects instead
 * of merging them, so pages that only set title/url would silently lose og:site_name and og:locale.
 * Social previews use the route's 1200×630 opengraph-image, hence the large card.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  socialTitle = title,
  socialDescription = description,
}: {
  title: string;
  /** Use the title verbatim, without the layout's "| CopyPaste Unicode" suffix. */
  absoluteTitle?: boolean;
  description: string;
  path: string;
  socialTitle?: string;
  socialDescription?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
    },
    alternates: { canonical: url },
  };
}
