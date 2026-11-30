// Kept apart from index.ts so client components can use them without bundling every page's data.

/** "U+3164", or space-separated code points for sequences such as "✔️". */
export function codePoints(text: string): string {
  return Array.from(text, (ch) => "U+" + ch.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")).join(" ");
}

export function htmlEntity(row: { char: string; entity?: string }): string {
  return row.entity ?? Array.from(row.char, (ch) => `&#x${ch.codePointAt(0)!.toString(16).toUpperCase()};`).join("");
}

const BLANK_CHARS = "\\s\\u200B-\\u200D\\u2060\\u2800\\u3164\\u115F\\u1160\\uFEFF";

/** Characters that render as nothing (or only space) and need a visual placeholder. */
export function isBlank(text: string): boolean {
  return new RegExp(`^[${BLANK_CHARS}]+$`, "u").test(text);
}

/** How many blank/invisible characters a string contains (for the test paste box). */
export function countBlanks(text: string): number {
  return text.match(new RegExp(`[${BLANK_CHARS}]`, "gu"))?.length ?? 0;
}

/** Lone combining marks need a dotted-circle base (◌) to be visible. */
export function isCombiningMark(text: string): boolean {
  return /^\p{M}+$/u.test(text);
}

/** Length in user-perceived code points, which is closer to how games count name length. */
export function charLength(text: string): number {
  return Array.from(text).length;
}
