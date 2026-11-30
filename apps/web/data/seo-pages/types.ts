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
  howTo: { steps: readonly [string, string, string]; tip: string };
  unicode: readonly UnicodeRow[];
  /** Slugs of 4–5 closely related landing pages. */
  related: readonly string[];
}
