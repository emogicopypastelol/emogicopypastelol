import { emojiCategories, kaomoji, kaomojiCategories, symbolCategories, symbols } from "@repo/data";
import { getSeoPage, seoPagePath, seoPages, type PageGuide } from "@/data/seo-pages";
import { duplicateSentenceProblems, guideProblems } from "@/data/seo-pages/guideText";
import { emojiCategoryGuides } from "./emoji";
import { kaomojiCategoryGuides } from "./kaomoji";
import { symbolCategoryGuides } from "./symbols";

/**
 * Written guides for category pages (/emoji/[slug], /symbols/[slug], /kaomoji/[slug]), rendered
 * below the character grid. Same shape and rules as the landing-page guides in data/seo-pages.
 */
export function getEmojiCategoryGuide(slug: string): PageGuide | undefined {
  return emojiCategoryGuides[slug];
}

export function getSymbolCategoryGuide(slug: string): PageGuide | undefined {
  return symbolCategoryGuides[slug];
}

export function getKaomojiCategoryGuide(slug: string): PageGuide | undefined {
  return kaomojiCategoryGuides[slug];
}

/** Every category guide with its page path, for reports and the cross-page uniqueness check. */
export function categoryGuideEntries(): { path: string; guide: PageGuide }[] {
  return [
    ...Object.entries(emojiCategoryGuides).map(([slug, guide]) => ({ path: `/emoji/${slug}`, guide })),
    ...Object.entries(symbolCategoryGuides).map(([slug, guide]) => ({ path: `/symbols/${slug}`, guide })),
    ...Object.entries(kaomojiCategoryGuides).map(([slug, guide]) => ({ path: `/kaomoji/${slug}`, guide })),
  ];
}

// ── Build-time validation ────────────────────────────────────
// Imported by the category routes, so a missing, short or copied guide fails `next build`.

function validate() {
  const problems: string[] = [];

  // Which categories need a guide: every emoji category, symbol categories that have symbols, and
  // kaomoji categories that are not replaced by a landing page of the same slug.
  const required = [
    ...emojiCategories.map((c) => ({ key: c.slug, map: emojiCategoryGuides, path: `/emoji/${c.slug}` })),
    ...symbolCategories
      .filter((c) => symbols.some((s) => s.category === c.slug))
      .map((c) => ({ key: c.slug, map: symbolCategoryGuides, path: `/symbols/${c.slug}` })),
    ...kaomojiCategories
      .filter((c) => !getSeoPage("kaomoji", c.slug) && kaomoji.some((k) => k.category === c.slug))
      .map((c) => ({ key: c.slug, map: kaomojiCategoryGuides, path: `/kaomoji/${c.slug}` })),
  ];
  for (const { key, map, path } of required) {
    if (!map[key]) problems.push(`[${path}] has no guide in data/category-guides/`);
  }

  const requiredPaths = new Set(required.map((r) => r.path));
  const entries = categoryGuideEntries();
  for (const { path, guide } of entries) {
    if (!requiredPaths.has(path)) problems.push(`[${path}] guide has no matching non-empty category`);
    problems.push(...guideProblems(path, guide));
  }

  // Uniqueness across every guide on the site, landing pages included.
  problems.push(
    ...duplicateSentenceProblems([
      ...seoPages.map((page) => ({ id: seoPagePath(page), guide: page.guide })),
      ...entries.map(({ path, guide }) => ({ id: path, guide })),
    ])
  );

  if (problems.length) throw new Error(`[category-guides] Invalid guide data:\n  ${problems.join("\n  ")}`);
}

validate();
