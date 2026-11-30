import { isBlank } from "@/data/seo-pages/unicode";

let segmenter: Intl.Segmenter | null | undefined;

/** User-perceived characters: 👨‍👩‍👧 and 🇮🇳 count as one. */
export function graphemeCount(text: string): number {
  segmenter ??= typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter() : null;
  if (!segmenter) return Array.from(text).length;
  let count = 0;
  for (const _ of segmenter.segment(text)) count++;
  return count;
}

/**
 * Whether a copy item needs a wide card instead of a square emoji tile: kaomoji, bracket pairs,
 * dividers, and invisible characters (which show their name instead of a blank tile).
 */
export function isWideGlyph(text: string): boolean {
  return isBlank(text) || graphemeCount(text) > 1;
}

export { isBlank };
