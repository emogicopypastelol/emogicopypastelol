import { activateCharacterButton } from "@/lib/copyActions";
import { ensureOverlays, hideTileFocus, hideTileHover, isOverlayTile, showTileFocus, showTileHover } from "@/lib/tileHighlight";

const findTile = (target: EventTarget | null) =>
  (target as Element | null)?.closest?.<HTMLElement>("button[data-char]") ?? null;

/**
 * One delegated set of listeners for every emoji tile inside `container`: click copies.
 * Returns a cleanup function.
 */
export function attachGridInteractions(container: HTMLElement): () => void {
  const onClick = (e: MouseEvent) => {
    const tile = findTile(e.target);
    if (tile) activateCharacterButton(tile);
  };

  // Hover and keyboard-focus feedback go on a shared overlay instead of tile :hover styles,
  // so moving across the grid never repaints (and re-rasters) the emoji glyphs.
  const onPointerOver = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const tile = findTile(e.target);
    if (tile && isOverlayTile(tile)) showTileHover(tile);
    else hideTileHover();
  };
  const onPointerLeave = () => hideTileHover();
  const onFocusIn = (e: FocusEvent) => {
    const tile = findTile(e.target);
    if (tile && isOverlayTile(tile) && tile.matches(":focus-visible")) showTileFocus(tile);
  };
  const onFocusOut = (e: FocusEvent) => {
    const tile = findTile(e.target);
    if (tile && isOverlayTile(tile)) hideTileFocus(tile);
  };

  ensureOverlays();
  container.addEventListener("click", onClick);
  container.addEventListener("pointerover", onPointerOver);
  container.addEventListener("pointerleave", onPointerLeave);
  container.addEventListener("focusin", onFocusIn);
  container.addEventListener("focusout", onFocusOut);

  return () => {
    hideTileHover();
    hideTileFocus();
    container.removeEventListener("click", onClick);
    container.removeEventListener("pointerover", onPointerOver);
    container.removeEventListener("pointerleave", onPointerLeave);
    container.removeEventListener("focusin", onFocusIn);
    container.removeEventListener("focusout", onFocusOut);
  };
}
