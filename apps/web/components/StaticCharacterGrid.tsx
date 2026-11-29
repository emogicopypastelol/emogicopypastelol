import type { CharacterItem } from "@repo/types";
import { EmojiGrid } from "./EmojiGrid";
import { CopyHandler } from "./CopyHandler";

/** Server-rendered grid for category, detail and search pages; CopyHandler adds the click behaviour. */
export function StaticCharacterGrid({
  items,
  gridId = "static-character-grid",
  isKaomoji = false,
  eagerImages = 0,
}: {
  items: CharacterItem[];
  gridId?: string;
  isKaomoji?: boolean;
  eagerImages?: number;
}) {
  return (
    <>
      <EmojiGrid items={items} gridId={gridId} isKaomoji={isKaomoji} eagerImages={eagerImages} />
      <CopyHandler gridRef={gridId} />
    </>
  );
}
