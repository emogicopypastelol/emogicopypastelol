/**
 * Programmatic SEO landing pages. Each page is pure data rendered by components/niche/NichePage
 * through the existing dynamic routes, so adding a page never means adding a route file.
 */

/** Which interactive copy UI sits above the fold. */
export type LayoutType = "invisible" | "builder" | "wide-cards" | "utility-grid";

/** The hub (category) page a landing page belongs to; drives its URL and breadcrumb. */
export type HubSlug = "invisible-text" | "symbols" | "kaomoji";

export interface CopyItem {
  /** Exactly what is copied (and shown). */
  char: string;
  /** Short human label: tooltip, aria-label and utility-card caption. */
  name: string;
  /** Builder pages: a left/right pair that wraps the composer text instead of being appended. */
  wrap?: readonly [string, string];
  /** Utility pages: keyboard shortcut badges, e.g. "Win: Ctrl+Alt+4". */
  shortcuts?: readonly string[];
}

export interface CopyGroup {
  label: string;
  items: readonly CopyItem[];
}

export interface InvisibleOption {
  char: string;
  name: string;
  note: string;
  recommended?: boolean;
}

export interface InvisibleConfig {
  options: readonly InvisibleOption[];
  /** Preset repeat counts shown as Small / Medium / Large. */
  sizes: readonly { label: string; count: number }[];
  /** Placed between repeats; "\n" turns a size into a multi-line blank message. */
  joiner?: string;
}

export interface UnicodeRow {
  char: string;
  /** Official Unicode character name (title case). */
  name: string;
  /** Short meaning or use on this page. */
  use: string;
  /** Named HTML entity when one exists; otherwise a hex entity is derived from the code point. */
  entity?: string;
}

/**
 * The written guide below a landing page's tool. Every page gets 400–600 words of its own copy;
 * index.ts fails the build if a page is outside that range or shares a sentence with another page.
 */
export interface PageGuide {
  /** "Introduction & Overview": what it is, how it works technically and why it is useful. 1–2 paragraphs. */
  overview: readonly string[];
  /** "Method 1: One-Click Copy" steps. */
  oneClick: readonly string[];
  /** "Method 2: Manual Copy & Testing" steps, using the page's text box. */
  manual: readonly string[];
  /** Practical tip shown under the two methods. */
  tip: string;
  /** "Where You Can Use It": concrete use cases for this page's characters. */
  uses: readonly { title: string; text: string }[];
  /** 4–5 questions; also emitted as FAQPage JSON-LD. */
  faqs: readonly { q: string; a: string }[];
}

/** A page as written in the data files, before its guide is attached. */
export type SeoPageData = Omit<SeoPage, "guide">;

export interface SeoPage {
  /** Last URL segment. Unique across all hubs. */
  slug: string;
  hub: HubSlug;
  layoutType: LayoutType;
  /** Used verbatim as both the <title> and the <h1>. */
  title: string;
  /** Short label for breadcrumbs, nav, footer and related links. */
  navLabel: string;
  /** Meta description, 140–155 characters (checked at build time). */
  description: string;
  /** One line under the H1. */
  intro: string;
  /** Representative glyph for link cards and OG images. */
  glyph: string;
  groups?: readonly CopyGroup[];
  invisible?: InvisibleConfig;
  /** Editorial section rendered below the tool. Lives in guides/, merged in by index.ts. */
  guide: PageGuide;
  unicode: readonly UnicodeRow[];
  /** Slugs of 4–5 closely related landing pages. */
  related: readonly string[];
}
