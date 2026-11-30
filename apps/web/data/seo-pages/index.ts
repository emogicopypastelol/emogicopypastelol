import { gamingPages } from "./gaming";
import { invisiblePages } from "./invisible";
import { kaomojiPages } from "./kaomoji";
import { socialPages } from "./social";
import { duplicateSentenceProblems, guideProblems } from "./guideText";
import { gamingGuides } from "./guides/gaming";
import { invisibleGuides } from "./guides/invisible";
import { kaomojiGuides } from "./guides/kaomoji";
import { socialGuides } from "./guides/social";
import { utilityGuides } from "./guides/utility";
import type { HubSlug, PageGuide, SeoPage, SeoPageData } from "./types";
import { utilityPages } from "./utility";

export type * from "./types";

export interface Hub {
  slug: HubSlug;
  /** Nav label, breadcrumb name and hub card heading. */
  name: string;
  path: string;
}

export const HUBS: Record<HubSlug, Hub> = {
  "invisible-text": { slug: "invisible-text", name: "Invisible Text", path: "/invisible-text" },
  symbols: { slug: "symbols", name: "Symbols", path: "/symbols" },
  kaomoji: { slug: "kaomoji", name: "Kaomoji", path: "/kaomoji" },
};

const guides: Record<string, PageGuide> = {
  ...invisibleGuides,
  ...socialGuides,
  ...gamingGuides,
  ...kaomojiGuides,
  ...utilityGuides,
};

function withGuide(page: SeoPageData): SeoPage {
  const guide = guides[page.slug];
  if (!guide) throw new Error(`[seo-pages] "${page.slug}" has no guide in data/seo-pages/guides/`);
  return { ...page, guide };
}

export const seoPages: readonly SeoPage[] = [
  ...invisiblePages,
  ...socialPages,
  ...gamingPages,
  ...kaomojiPages,
  ...utilityPages,
].map(withGuide);


const bySlug = new Map(seoPages.map((page) => [page.slug, page]));

/** Invisible-text pages live at the site root (/invisible-space-bgmi); the rest under their hub. */
export function seoPagePath(page: Pick<SeoPage, "hub" | "slug">): string {
  return page.hub === "invisible-text" ? `/${page.slug}` : `${HUBS[page.hub].path}/${page.slug}`;
}

/** The page served at `/{slug}` (root) or `/{hub}/{slug}`, if any. */
export function getSeoPage(hub: HubSlug, slug: string): SeoPage | undefined {
  const page = bySlug.get(slug);
  return page?.hub === hub ? page : undefined;
}

export function getSeoPagesByHub(hub: HubSlug): SeoPage[] {
  return seoPages.filter((page) => page.hub === hub);
}

export function getSeoPageBySlug(slug: string): SeoPage {
  const page = bySlug.get(slug);
  if (!page) throw new Error(`[seo-pages] Unknown page slug "${slug}"`);
  return page;
}

export function getRelatedPages(page: SeoPage): SeoPage[] {
  return page.related.map(getSeoPageBySlug);
}

export { codePoints, htmlEntity, isBlank, isCombiningMark } from "./unicode";

// ── Build-time validation ────────────────────────────────────
// Imported by every route that renders these pages, so a bad entry fails `next build`.

function validate() {
  const problems: string[] = [];
  const slugs = new Set<string>();

  for (const page of seoPages) {
    const at = `[${page.slug}]`;
    if (slugs.has(page.slug)) problems.push(`${at} duplicate slug`);
    slugs.add(page.slug);

    const len = page.description.length;
    if (len < 140 || len > 155) problems.push(`${at} description is ${len} chars (want 140–155)`);
    if (page.related.length < 4 || page.related.length > 5) problems.push(`${at} needs 4–5 related pages`);
    if (page.unicode.length < 3 || page.unicode.length > 5) problems.push(`${at} needs 3–5 Unicode rows`);
    for (const slug of page.related) {
      if (slug === page.slug) problems.push(`${at} links to itself`);
      else if (!bySlug.has(slug)) problems.push(`${at} related page "${slug}" does not exist`);
    }
    if (page.layoutType === "invisible" ? !page.invisible : !page.groups?.length) {
      problems.push(`${at} layout "${page.layoutType}" is missing its copy data`);
    }

    problems.push(...guideProblems(page.slug, page.guide));
  }

  problems.push(...duplicateSentenceProblems(seoPages.map((page) => ({ id: page.slug, guide: page.guide }))));
  for (const slug of Object.keys(guides)) {
    if (!bySlug.has(slug)) problems.push(`[${slug}] guide has no matching page`);
  }

  if (problems.length) throw new Error(`[seo-pages] Invalid page data:\n  ${problems.join("\n  ")}`);
}

validate();
