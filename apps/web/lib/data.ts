import "server-only";

import { adaptUnicodeEmojiData } from "@repo/data";
import type { CharacterItem } from "@repo/types";

let cachedEmoji: CharacterItem[] | null = null;

export function getAllEmoji(): CharacterItem[] {
  cachedEmoji ??= adaptUnicodeEmojiData();
  return cachedEmoji;
}

export function getEmojiBySlug(slug: string): CharacterItem | undefined {
  return getAllEmoji().find((e) => e.slug === slug || e.id === slug);
}

export function getEmojiByCategory(category: string): CharacterItem[] {
  return getAllEmoji().filter((e) => e.category === category);
}
