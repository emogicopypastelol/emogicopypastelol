import type { Metadata } from "next";

export const SITE_URL = "https://emogilol.vercel.app";
export const SITE_NAME = "CopyPaste Unicode";

/**
 * Metadata for an indexable page. Next replaces a parent's `openGraph` and `twitter` objects instead
 * of merging them, so pages that only set title/url would silently lose og:site_name and og:locale.
 * Social previews use the route's 1200×630 opengraph-image, hence the large card.
 */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle = title,
  socialDescription = description,
}: {
  title: string;
  description: string;
  path: string;
  socialTitle?: string;
  socialDescription?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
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
