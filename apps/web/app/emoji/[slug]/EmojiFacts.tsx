import Link from "next/link";
import type { ReactNode } from "react";
import type { CharacterItem } from "@repo/types";

const ZWJ = 0x200d;
const VS16 = 0xfe0f;
const KEYCAP = 0x20e3;
const SKIN_TONES = "🏻 🏼 🏽 🏾 🏿";

// Release year of each Emoji version. E0.6 / E0.7 are emoji that came from Unicode 6.0 / 7.0.
const EMOJI_VERSION_YEAR: Record<string, number> = {
  "0.6": 2010,
  "0.7": 2014,
  "1.0": 2015,
  "2.0": 2015,
  "3.0": 2016,
  "4.0": 2016,
  "5.0": 2017,
  "11.0": 2018,
  "12.0": 2019,
  "12.1": 2019,
  "13.0": 2020,
  "13.1": 2020,
  "14.0": 2021,
  "15.0": 2022,
  "15.1": 2023,
};

const hex = (cp: number) => cp.toString(16).toUpperCase();
const isRegionalIndicator = (cp: number) => cp >= 0x1f1e6 && cp <= 0x1f1ff;
const isTag = (cp: number) => cp >= 0xe0020 && cp <= 0xe007f;

function codePoints(char: string): number[] {
  return Array.from(char, (c) => c.codePointAt(0)!);
}

function versionLabel(version?: string): string | null {
  if (!version) return null;
  const year = EMOJI_VERSION_YEAR[version];
  return year ? `Emoji ${version} (${year})` : `Emoji ${version}`;
}

type Kind = "single" | "zwj" | "flag" | "subdivision-flag" | "keycap" | "presentation";

function sequenceKind(cps: number[]): Kind {
  if (cps.length === 1) return "single";
  if (cps.includes(ZWJ)) return "zwj";
  if (cps.length === 2 && cps.every(isRegionalIndicator)) return "flag";
  if (cps.some(isTag)) return "subdivision-flag";
  if (cps.includes(KEYCAP)) return "keycap";
  return "presentation";
}

/** Splits a ZWJ sequence into its visible parts and links the ones that have their own page. */
function zwjParts(char: string, all: CharacterItem[]) {
  const byChar = new Map(all.map((e) => [e.character, e]));
  const strip = (s: string) => s.replace(/️/g, "");
  return char.split("‍").map((part) => ({
    part,
    item: byChar.get(part) ?? byChar.get(strip(part)) ?? byChar.get(`${strip(part)}️`),
  }));
}

/** Short, data-driven description so every detail page says something specific about its emoji. */
export function describeEmoji(emoji: CharacterItem, categoryName: string): string[] {
  const cps = codePoints(emoji.character);
  const kind = sequenceKind(cps);
  const version = versionLabel(emoji.version);
  const sentences: string[] = [];

  sentences.push(
    `${emoji.character} ${emoji.name} is a ${categoryName} emoji${version ? ` added in ${version}` : ""}.`
  );

  switch (kind) {
    case "single":
      sentences.push(`It is a single Unicode character, ${emoji.unicode?.[0]}.`);
      break;
    case "zwj": {
      const parts = cps.filter((cp) => cp !== ZWJ && cp !== VS16).length;
      sentences.push(
        `It is a ZWJ sequence: ${parts} emoji joined by the Zero Width Joiner (U+200D). Devices that don't support this combination show the parts side by side instead.`
      );
      break;
    }
    case "flag": {
      const letters = cps.map((cp) => String.fromCharCode(cp - 0x1f1e6 + 65)).join("");
      sentences.push(
        `It is made of two regional indicator symbols for the country code ${letters}. Windows does not draw flag emoji, so there it appears as the letters ${letters}.`
      );
      break;
    }
    case "subdivision-flag":
      sentences.push(
        "It is a tag sequence: a black flag (U+1F3F4) followed by invisible tag characters that spell the region code. Support is limited, and many devices show a plain black flag."
      );
      break;
    case "keycap":
      sentences.push(
        "It is a keycap sequence: a character, the emoji variation selector (U+FE0F) and the combining enclosing keycap (U+20E3)."
      );
      break;
    case "presentation":
      sentences.push(
        "It ends with variation selector-16 (U+FE0F), which asks the device to draw the colorful emoji instead of a plain text symbol."
      );
      break;
  }

  if (emoji.skinToneSupport) {
    sentences.push(`It supports the five skin tone modifiers (${SKIN_TONES}).`);
  }

  return sentences;
}

export function EmojiFacts({
  emoji,
  categoryName,
  allEmoji,
}: {
  emoji: CharacterItem;
  categoryName: string;
  allEmoji: CharacterItem[];
}) {
  const cps = codePoints(emoji.character);
  const utf8 = Array.from(new TextEncoder().encode(emoji.character), (b) =>
    b.toString(16).toUpperCase().padStart(2, "0")
  ).join(" ");
  const version = versionLabel(emoji.version);
  const parts = sequenceKind(cps) === "zwj" ? zwjParts(emoji.character, allEmoji) : null;

  const rows: [string, ReactNode][] = [
    ["Code points", emoji.unicode?.join(" ")],
    ["HTML (hex)", cps.map((cp) => `&#x${hex(cp)};`).join("")],
    ["HTML (decimal)", cps.map((cp) => `&#${cp};`).join("")],
    ["CSS", cps.map((cp) => `\\${hex(cp)}`).join(" ")],
    ["JavaScript", cps.map((cp) => `\\u{${hex(cp)}}`).join("")],
    ["UTF-8 bytes", utf8],
  ];

  return (
    <section className="mt-8" aria-labelledby="emoji-facts-title">
      <h2 id="emoji-facts-title" className="text-base font-semibold mb-3">
        {emoji.name} Emoji Codes
      </h2>
      <div className="emoji-table-wrap emoji-facts">
        <table className="w-full text-sm">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-border/50">
                <th scope="row">{label}</th>
                <td className="font-mono text-xs break-all">{value}</td>
              </tr>
            ))}
            {parts && (
              <tr className="border-b border-border/50">
                <th scope="row">Made of</th>
                <td>
                  {parts.map(({ part, item }, i) => (
                    <span key={i}>
                      {i > 0 && <span className="text-muted-foreground"> + </span>}
                      {item ? (
                        <Link href={`/emoji/${item.slug}`} className="hover:text-primary" title={item.name}>
                          <span className="emoji-char">{part}</span> {item.name}
                        </Link>
                      ) : (
                        <span className="emoji-char">{part}</span>
                      )}
                    </span>
                  ))}
                </td>
              </tr>
            )}
            <tr className="border-b border-border/50">
              <th scope="row">Category</th>
              <td>
                <Link href={`/emoji/${emoji.category}`} className="hover:text-primary">
                  {categoryName}
                </Link>
              </td>
            </tr>
            {version && (
              <tr className="border-b border-border/50">
                <th scope="row">Introduced</th>
                <td>{version}</td>
              </tr>
            )}
            <tr>
              <th scope="row">Skin tones</th>
              <td>{emoji.skinToneSupport ? `Yes (${SKIN_TONES})` : "No"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
