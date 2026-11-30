import type { CharacterItem } from "@repo/types";
import { isBlank, isWideGlyph } from "@/lib/glyphs";
import { applySkinTone } from "@/lib/skinTone";
import { EmojiGlyph } from "./EmojiGlyph";

export type GridItem = Pick<CharacterItem, "id" | "character" | "name" | "category" | "type" | "skinToneSupport">;

/** Twemoji images loaded eagerly in a grid that starts in the first viewport. */
export const EAGER_IMAGES = 24;

/**
 * Plain buttons carrying data-* attributes; behaviour is attached once per container by
 * attachGridInteractions, so a 1,900-emoji grid has no per-tile state or listeners.
 *
 * Grids are square emoji tiles or wide cards (kaomoji and other multi-character items).
 * A "row" (Recently copied) mixes both, choosing per item.
 */
export function EmojiGrid({
  items,
  gridId,
  isKaomoji = false,
  eagerImages = 0,
  skinTone = 0,
  roving = false,
  layout = "grid",
}: {
  items: GridItem[];
  gridId?: string;
  isKaomoji?: boolean;
  /** Twemoji images to load immediately: set for grids that start in the first viewport. */
  eagerImages?: number;
  skinTone?: number;
  /** Arrow-key navigation manages focus, so tiles are skipped by Tab. */
  roving?: boolean;
  layout?: "grid" | "row";
}) {
  const isRow = layout === "row";
  const isKaomojiGrid = !isRow && (isKaomoji || items.some((i) => i.type === "kaomoji"));
  const gridClass = isRow ? "character-row" : isKaomojiGrid ? "kaomoji-grid" : "character-grid";

  return (
    <div id={gridId} className={gridClass} data-emoji-grid={layout}>
      {items.map((item, index) => {
        const character = item.skinToneSupport ? applySkinTone(item.character, skinTone) : item.character;
        const wide = isRow ? item.type === "kaomoji" || isWideGlyph(character) : isKaomojiGrid;
        return (
          <button
            // Recents can hold 👍 and 👍🏽, which share an id.
            key={item.id + item.character}
            className={wide ? "kaomoji-cell" : "character-cell emoji-char"}
            data-char={character}
            data-name={item.name}
            data-id={item.id}
            title={item.name}
            aria-label={item.name}
            tabIndex={roving ? -1 : undefined}
            type="button"
          >
            {!wide ? (
              <EmojiGlyph character={character} name={item.name} category={item.category} eager={index < eagerImages} />
            ) : isBlank(character) ? (
              <span className="kaomoji-cell__blank">{item.name}</span>
            ) : (
              <span>{character}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
