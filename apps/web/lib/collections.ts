import "server-only";

import { kaomoji, kaomojiCategories, symbolCategories, symbols } from "@repo/data";
import type { Category, CharacterItem } from "@repo/types";
import type { CollectionGroup, CollectionItem, CollectionSection } from "@/components/CollectionPicker";
import { getSeoPageBySlug, seoPagePath } from "@/data/seo-pages";
import { isWideGlyph } from "@/lib/glyphs";

/**
 * What each picker page (/symbols, /kaomoji, /gaming-names, /bio-symbols, /popular) shows, in
 * order. A section is either a symbol/kaomoji category or one of the niche landing pages in
 * data/seo-pages; its header links to that page.
 */
type Source =
  | { kind: "symbols" | "kaomoji"; slug: string; label?: string }
  | { kind: "page"; slug: string; label: string };

export type CollectionKey = "symbols" | "kaomoji" | "gaming-names" | "bio-symbols" | "popular";

const COLLECTIONS: Record<CollectionKey, Source[]> = {
  symbols: symbolCategories.map((cat) => ({ kind: "symbols", slug: cat.slug })),
  kaomoji: [
    { kind: "page", slug: "shrug", label: "Shrug" },
    { kind: "page", slug: "table-flip", label: "Table Flip" },
    { kind: "page", slug: "lenny-face", label: "Lenny" },
    { kind: "page", slug: "bear-cat", label: "Bear & Cat" },
    { kind: "page", slug: "crying-sad", label: "Crying" },
    ...kaomojiCategories.map((cat) => ({ kind: "kaomoji" as const, slug: cat.slug })),
  ],
  "gaming-names": [
    { kind: "page", slug: "gaming-clan-name", label: "Clan Name" },
    { kind: "page", slug: "crown-king-vip", label: "Crown & VIP" },
    { kind: "page", slug: "wing-symbols", label: "Wings" },
    { kind: "page", slug: "gun-weapon-symbols", label: "Weapons" },
    { kind: "page", slug: "invisible-space-free-fire", label: "Invisible Name" },
    { kind: "page", slug: "invisible-space-bgmi", label: "BGMI Invisible" },
  ],
  "bio-symbols": [
    { kind: "page", slug: "aesthetic-instagram-bio", label: "Aesthetic" },
    { kind: "page", slug: "cute-instagram-bio-girls", label: "Cute" },
    { kind: "page", slug: "attitude-bio-boys", label: "Attitude" },
    { kind: "page", slug: "divider-lines", label: "Dividers" },
    { kind: "page", slug: "blue-tick-checkmark", label: "Blue Tick" },
    { kind: "page", slug: "invisible-character-instagram", label: "Invisible" },
  ],
  popular: [
    { kind: "symbols", slug: "hearts", label: "Hearts" },
    { kind: "symbols", slug: "stars", label: "Stars" },
    { kind: "symbols", slug: "arrows", label: "Arrows" },
    { kind: "page", slug: "religious-symbols", label: "Religious" },
    { kind: "page", slug: "rupee-currency-symbols", label: "Rupee & Currency" },
    { kind: "page", slug: "whatsapp-blank-message", label: "Blank Message" },
  ],
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** "Happy & Smiling" → "Happy", "Heart Symbols" → "Hearts"-style short labels for the bar. */
const shortLabel = (name: string) => name.split(" & ")[0]!.replace(/ (Symbols|Kaomoji)$/, "");

const fromCharacter = (item: CharacterItem): CollectionItem => ({
  id: item.id,
  character: item.character,
  name: item.name,
  category: item.category,
  ...(item.type && { type: item.type }),
  terms: item.keywords.join(" "),
});

const fromCopyItem = (char: string, name: string): CollectionItem => ({
  id: slugify(name) || char,
  character: char,
  name,
  category: "",
});

const group = (items: CollectionItem[], label?: string): CollectionGroup => ({
  ...(label && { label }),
  wide: items.some((item) => item.type === "kaomoji" || isWideGlyph(item.character)),
  items,
});

function categorySection(kind: "symbols" | "kaomoji", slug: string, label?: string): CollectionSection {
  const categories: Category[] = kind === "symbols" ? symbolCategories : kaomojiCategories;
  const list = kind === "symbols" ? symbols : kaomoji;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) throw new Error(`[collections] Unknown ${kind} category "${slug}"`);
  return {
    slug: `${kind}-${slug}`,
    name: cat.name,
    navLabel: label ?? shortLabel(cat.name),
    href: `/${kind}/${slug}`,
    count: 0,
    groups: [group(list.filter((item) => item.category === slug).map(fromCharacter))],
  };
}

function pageSection(slug: string, label: string): CollectionSection {
  const page = getSeoPageBySlug(slug);
  const groups = page.groups
    ? page.groups.map((g) => group(g.items.map((item) => fromCopyItem(item.char, item.name)), g.label))
    : [
        group(
          (page.invisible?.options ?? [])
            // A plain space or line break on its own isn't worth a tile.
            .filter((option) => !/^\s+$/.test(option.char))
            .map((option) => fromCopyItem(option.char, option.name))
        ),
      ];
  return { slug: `page-${slug}`, name: page.navLabel, navLabel: label, href: seoPagePath(page), count: 0, groups };
}

/**
 * The sections of one picker page. Each character appears once per page (first section wins),
 * and sections left empty by that are dropped.
 */
export function getCollection(key: CollectionKey): CollectionSection[] {
  const seen = new Set<string>();
  const sections: CollectionSection[] = [];

  for (const source of COLLECTIONS[key]) {
    const section =
      source.kind === "page" ? pageSection(source.slug, source.label) : categorySection(source.kind, source.slug, source.label);

    const groups = section.groups
      .map((g) => {
        const items = g.items.filter((item) => !seen.has(item.character) && seen.add(item.character));
        return { ...g, items };
      })
      .filter((g) => g.items.length > 0);

    const count = groups.reduce((sum, g) => sum + g.items.length, 0);
    if (count > 0) sections.push({ ...section, groups, count });
  }
  return sections;
}
