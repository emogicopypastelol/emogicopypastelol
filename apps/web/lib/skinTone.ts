export const SKIN_TONES = [
  { label: "Default", swatch: "#ffcc4d" },
  { label: "Light", swatch: "#f7dece" },
  { label: "Medium-light", swatch: "#f3d2a2" },
  { label: "Medium", swatch: "#d5ab88" },
  { label: "Medium-dark", swatch: "#af7e57" },
  { label: "Dark", swatch: "#7c533e" },
] as const;

const ZWJ = "\u200D";
const HANDSHAKE = "\u{1F91D}";
const MODIFIERS = ["", "\u{1F3FB}", "\u{1F3FC}", "\u{1F3FD}", "\u{1F3FE}", "\u{1F3FF}"];

/**
 * Applies a Fitzpatrick modifier after every person in the sequence, so 👩‍💻 → 👩🏽‍💻 and 🧑‍🤝‍🧑 gets the
 * same tone for both people (both forms are RGI). The FE0F that may follow a base is dropped,
 * since the modifier already forces emoji presentation.
 */
export function applySkinTone(char: string, tone: number): string {
  if (!tone) return char;
  const isSequence = char.includes(ZWJ);
  return char.replace(/(\p{Emoji_Modifier_Base})\uFE0F?/gu, (match, base: string) =>
    // 🤝 takes a tone on its own, but inside "people holding hands" only the people do.
    isSequence && base === HANDSHAKE ? match : base + MODIFIERS[tone]
  );
}
