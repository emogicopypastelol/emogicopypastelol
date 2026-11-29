/*
 * next/og ships only Geist (Latin) and fetches fallback fonts in a single batch. When any family in
 * that batch has none of the requested glyphs, Google Fonts answers 400 and the whole batch is
 * dropped, so kaomoji and symbols such as ∀ ♡ ┻━┻ render as tofu. Loading each family on its own
 * means one miss can't take the others down with it.
 */

// Tried in order for each glyph, so Geist keeps the Latin text looking the same as before.
const FAMILIES = ["Geist", "Noto Sans", "Noto Sans Math", "Noto Sans Symbols 2", "Noto Sans Symbols", "Noto Sans JP"];

// Static labels in the images ("CopyPaste Unicode", "—", "·") must exist in the Geist subset too.
const BASE_TEXT = String.fromCharCode(...Array.from({ length: 95 }, (_, i) => i + 32)) + "—·";

// An old Safari UA makes Google Fonts serve TTF; satori can't read WOFF2.
const TTF_USER_AGENT =
  "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1";

async function loadGoogleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}&text=${encodeURIComponent(text)}`;
    const css = await fetch(cssUrl, { headers: { "User-Agent": TTF_USER_AGENT } });
    // 400 means this family has none of the glyphs, which is expected for most of them.
    if (!css.ok) return null;

    const fontUrl = (await css.text()).match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!fontUrl) return null;

    const font = await fetch(fontUrl);
    return font.ok ? await font.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * Font subsets covering `text` for ImageResponse's `fonts` option. Returns undefined (next/og's
 * defaults) if Geist itself can't be fetched, so a Google Fonts outage degrades to the old output.
 */
export async function loadOgFonts(text: string) {
  // Emoji-capable characters (♥ © ☀) and emoji building blocks (flag letters, ZWJ, skin tones)
  // are left out so they still render as colour Twemoji.
  const glyphs = [...new Set(text)]
    .filter((c) => c.trim() && !/\p{Extended_Pictographic}|\p{Emoji_Component}/u.test(c))
    .join("");

  const fonts = await Promise.all(
    FAMILIES.map(async (name, i) => {
      const subset = i === 0 ? BASE_TEXT + glyphs : glyphs;
      const data = subset ? await loadGoogleFont(name, subset) : null;
      return data && { name, data, weight: 400 as const, style: "normal" as const };
    })
  );

  if (!fonts[0]) return undefined;
  return fonts.filter((font) => font !== null);
}
