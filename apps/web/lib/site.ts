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
