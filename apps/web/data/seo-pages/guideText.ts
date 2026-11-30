import type { PageGuide } from "./types";

/** Counts words the way a reader would: tokens with at least one letter or digit (so "→" or "꧁" alone don't count). */
export function countWords(text: string): number {
  return text.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** Every piece of a guide's copy, in reading order. Fixed headings ("Method 1: One-Click Copy") are not included. */
export function guideTexts(guide: PageGuide): string[] {
  return [
    ...guide.overview,
    ...guide.oneClick,
    ...guide.manual,
    guide.tip,
    ...guide.uses.flatMap((use) => [use.title, use.text]),
    ...guide.faqs.flatMap((faq) => [faq.q, faq.a]),
  ];
}

export function guideWordCount(guide: PageGuide): number {
  return guideTexts(guide).reduce((sum, text) => sum + countWords(text), 0);
}

/** Word range for every guide (AdSense "low value content" floor, readability ceiling). */
export const GUIDE_WORDS = { min: 400, max: 600 } as const;

/** Structural rules every guide must meet; returns human-readable problems prefixed with `id`. */
export function guideProblems(id: string, guide: PageGuide): string[] {
  const at = `[${id}]`;
  const problems: string[] = [];
  const words = guideWordCount(guide);
  if (words < GUIDE_WORDS.min || words > GUIDE_WORDS.max) {
    problems.push(`${at} guide has ${words} words (want ${GUIDE_WORDS.min}–${GUIDE_WORDS.max})`);
  }
  if (guide.overview.length < 1 || guide.overview.length > 2) problems.push(`${at} overview needs 1–2 paragraphs`);
  if (guide.oneClick.length < 2 || guide.manual.length < 2) problems.push(`${at} each method needs 2+ steps`);
  if (guide.uses.length < 4 || guide.uses.length > 6) problems.push(`${at} needs 4–6 use cases`);
  if (guide.faqs.length < 4 || guide.faqs.length > 5) problems.push(`${at} needs 4–5 FAQs`);
  return problems;
}

/** Every guide must be its own writing: no sentence of 6+ words may appear in two guides. */
export function duplicateSentenceProblems(entries: readonly { id: string; guide: PageGuide }[]): string[] {
  const problems: string[] = [];
  const owner = new Map<string, string>();
  for (const { id, guide } of entries) {
    for (const sentence of new Set(guideSentences(guide))) {
      const first = owner.get(sentence);
      if (first && first !== id) problems.push(`[${id}] repeats a sentence from [${first}]: "${sentence}"`);
      else owner.set(sentence, id);
    }
  }
  return problems;
}

/**
 * Sentences of 6+ words, normalized, for the cross-page duplicate check. Punctuation is dropped but
 * symbols are kept, so "Why does 🪽 show as a box?" and "Why does 🗸 show as a box?" stay distinct.
 */
export function guideSentences(guide: PageGuide): string[] {
  return guideTexts(guide)
    .flatMap((text) => text.split(/(?<=[.!?])\s+/))
    .map((sentence) => sentence.toLowerCase().replace(/[\p{P}]/gu, "").replace(/\s+/g, " ").trim())
    .filter((sentence) => countWords(sentence) >= 6);
}
