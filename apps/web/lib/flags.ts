/*
 * Windows' Segoe UI Emoji has no regional-indicator flag glyphs (it shows "US", "GB", ...), and many
 * Windows installs render newer ZWJ sequences (😮‍💨, 🥲, 🥹) as tofu (▯). For those we show a Twemoji
 * SVG, while the copied text stays the real Unicode character.
 */

// Black, white, chequered, triangular and crossed flags.
const FLAG_BASE_CODEPOINTS = new Set([0x1f3f4, 0x1f3f3, 0x1f3c1, 0x1f6a9, 0x1f38c]);

// Kaomoji categories: these are text, never emoji images.
const TEXT_CATEGORIES = new Set(["happy", "love", "cute", "shrug", "sad", "angry"]);

// Twemoji has no artwork for these sequences, so map them to an equivalent file it does have.
const TWEMOJI_ALIASES: Record<string, string> = {
  "1f441-fe0f-200d-1f5e8-fe0f": "1f441-200d-1f5e8",
  "1f441-200d-1f5e8-fe0f": "1f441-200d-1f5e8",
  "1f1e8-1f1f5": "1f1eb-1f1f7", // Clipperton Island -> France
  "1f1e8-1f1f6": "1f1ec-1f1ec", // Sark -> Guernsey
  "1f1e9-1f1ec": "1f1ec-1f1e7", // Diego Garcia -> UK
  "1f1ea-1f1e6": "1f1ea-1f1f8", // Ceuta & Melilla -> Spain
};

const isRegionalIndicator = (cp: number) => cp >= 0x1f1e6 && cp <= 0x1f1ff;

export function isFlagEmoji(char: string, category?: string): boolean {
  if (category === "flags") return true;

  for (const symbol of char) {
    const cp = symbol.codePointAt(0)!;
    if (isRegionalIndicator(cp) || FLAG_BASE_CODEPOINTS.has(cp)) return true;
  }
  return false;
}

/**
 * Regular emoji use the native system font (no network request). Twemoji is reserved for flags
 * and for ZWJ / keycap sequences that older systems can't draw.
 */
export function shouldRenderTwemoji(char: string, category?: string): boolean {
  if (!char) return false;
  if (isFlagEmoji(char, category)) return true;

  if (
    category &&
    (category.includes("kaomoji") ||
      TEXT_CATEGORIES.has(category) ||
      (category === "animals" && char.length > 2))
  ) {
    return false;
  }

  return char.includes("\u200D") || char.includes("\u20E3");
}

export function getTwemojiUrl(char: string): string {
  const points = Array.from(char, (symbol) => symbol.codePointAt(0)!.toString(16));

  // Twemoji file names keep the FE0F variation selector only in ZWJ sequences.
  const codepoints = (points.includes("200d") ? points : points.filter((p) => p !== "fe0f")).join("-");

  return `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${TWEMOJI_ALIASES[codepoints] ?? codepoints}.svg`;
}
