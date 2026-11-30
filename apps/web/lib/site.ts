import type { Metadata } from "next";

/** Canonical origin for every absolute URL (canonical, sitemap, robots, JSON-LD, OG). No trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://emogilol.vercel.app").replace(/\/+$/, "");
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
