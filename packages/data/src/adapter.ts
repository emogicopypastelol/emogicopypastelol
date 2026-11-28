import type { CharacterItem } from "@repo/types";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const rawEmojiGroups = require("unicode-emoji-json/data-by-group.json") as RawEmojiGroup[];

interface RawEmoji {
  emoji: string;
  skin_tone_support: boolean;
  name: string;
  slug: string;
  unicode_version: string;
  emoji_version: string;
}

interface RawEmojiGroup {
  name: string;
  slug: string;
  emojis: RawEmoji[];
}

// "Smileys & People" and "Component" are group names used by older unicode-emoji-json releases.
const groupSlugMap: Record<string, string> = {
  "Smileys & Emotion": "smileys-emotion",
  "People & Body": "people-body",
  "Animals & Nature": "animals-nature",
  "Food & Drink": "food-drink",
  "Travel & Places": "travel-places",
  "Activities": "activities",
  "Objects": "objects",
  "Symbols": "symbols",
  "Flags": "flags",
  "Smileys & People": "smileys-emotion",
  "Component": "people-body",
};

// Extra search terms added whenever an emoji name contains the key word.
const keywordExpansions: Record<string, string[]> = {
  face: ["emoji", "expression"],
  heart: ["love", "affection"],
  hand: ["gesture"],
  flag: ["country", "nation"],
  cat: ["animal", "pet"],
  dog: ["animal", "pet"],
  fire: ["hot", "flame", "lit"],
  star: ["sparkle", "shine"],
  sun: ["weather", "bright"],
  moon: ["night", "sky"],
  cloud: ["weather", "sky"],
  flower: ["plant", "nature"],
  tree: ["plant", "nature"],
  food: ["eat", "meal"],
  drink: ["beverage"],
  car: ["vehicle", "transport"],
  house: ["home", "building"],
  book: ["read", "study"],
  music: ["song", "sound"],
  phone: ["call", "contact"],
  clock: ["time", "hour"],
  money: ["cash", "dollar", "currency"],
};

/** e.g. "😀" → ["U+1F600"] */
function getUnicodeCodePoints(char: string): string[] {
  return Array.from(
    char,
    (cp) => `U+${cp.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}`
  );
}

function nameToSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function extractKeywords(name: string): string[] {
  const words = name.toLowerCase().split(/[\s-]+/);
  const keywords = new Set(words.filter((w) => w.length > 1));

  for (const word of words) {
    for (const expansion of keywordExpansions[word] ?? []) {
      keywords.add(expansion);
    }
  }

  return Array.from(keywords);
}

export function adaptUnicodeEmojiData(
  groups: RawEmojiGroup[] = rawEmojiGroups
): CharacterItem[] {
  const items: CharacterItem[] = [];
  const seenSlugs = new Set<string>();

  for (const group of groups) {
    const categorySlug = groupSlugMap[group.name] || nameToSlug(group.name);

    for (const raw of group.emojis) {
      // Unicode 16.0+ emoji have no glyphs in common fonts or Twemoji yet and render as tofu (▯).
      if (parseFloat(raw.emoji_version) >= 16 || parseFloat(raw.unicode_version) >= 16) continue;

      let slug = raw.slug.replace(/_/g, "-");

      if (seenSlugs.has(slug)) {
        slug = `${slug}-${categorySlug}`;
      }
      seenSlugs.add(slug);

      const name = raw.name
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

      items.push({
        id: slug,
        character: raw.emoji,
        name,
        slug,
        type: "emoji",
        category: categorySlug,
        keywords: extractKeywords(raw.name),
        unicode: getUnicodeCodePoints(raw.emoji),
        version: raw.emoji_version,
        skinToneSupport: raw.skin_tone_support,
      });
    }
  }

  return items;
}
