import { activateCharacterButton } from "@/lib/copyActions";
import { ensureOverlays, hideTileFocus, hideTileHover, isOverlayTile, showTileFocus, showTileHover } from "@/lib/tileHighlight";

const LONG_PRESS_MS = 450;
const LONG_PRESS_SLOP_PX = 10;

const findTile = (target: EventTarget | null) =>
  (target as Element | null)?.closest?.<HTMLElement>("button[data-char]") ?? null;

/**
 * One delegated set of listeners for every emoji tile inside `container`:
 * click copies, Shift-click / Shift+Enter / touch long-press add to the combo.
 * Returns a cleanup function.
 */
export function attachGridInteractions(container: HTMLElement): () => void {
  let pressTimer: ReturnType<typeof setTimeout> | undefined;
  let pressStart: { x: number; y: number } | null = null;
  let suppressClick = false;

  const cancelPress = () => {
    clearTimeout(pressTimer);
    pressStart = null;
  };

  const onClick = (e: MouseEvent) => {
    const tile = findTile(e.target);
    if (!tile) return;
    if (suppressClick) {
      suppressClick = false;
      e.preventDefault();
      return;
    }
    activateCharacterButton(tile, { collect: e.shiftKey });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter") return;
    const tile = findTile(e.target);
    if (!tile) return;
    // Handle Enter ourselves so Shift+Enter collects instead of copying.
    e.preventDefault();
    activateCharacterButton(tile, { collect: e.shiftKey });
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "touch") return;
    const tile = findTile(e.target);
    if (!tile) return;
    pressStart = { x: e.clientX, y: e.clientY };
    pressTimer = setTimeout(() => {
      suppressClick = true;
      pressStart = null;
      activateCharacterButton(tile, { collect: true });
      navigator.vibrate?.(10);
    }, LONG_PRESS_MS);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!pressStart) return;
    if (Math.hypot(e.clientX - pressStart.x, e.clientY - pressStart.y) > LONG_PRESS_SLOP_PX) cancelPress();
  };

  // A long press would otherwise open the text-selection / context menu on touch devices.
  const onContextMenu = (e: Event) => {
    if (suppressClick && findTile(e.target)) e.preventDefault();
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
  container.addEventListener("keydown", onKeyDown);
  container.addEventListener("pointerdown", onPointerDown);
  container.addEventListener("pointermove", onPointerMove);
  container.addEventListener("pointerup", cancelPress);
  container.addEventListener("pointercancel", cancelPress);
  container.addEventListener("contextmenu", onContextMenu);

  return () => {
    cancelPress();
    hideTileHover();
    hideTileFocus();
    container.removeEventListener("click", onClick);
    container.removeEventListener("pointerover", onPointerOver);
    container.removeEventListener("pointerleave", onPointerLeave);
    container.removeEventListener("focusin", onFocusIn);
    container.removeEventListener("focusout", onFocusOut);
    container.removeEventListener("keydown", onKeyDown);
    container.removeEventListener("pointerdown", onPointerDown);
    container.removeEventListener("pointermove", onPointerMove);
    container.removeEventListener("pointerup", cancelPress);
    container.removeEventListener("pointercancel", cancelPress);
    container.removeEventListener("contextmenu", onContextMenu);
  };
}
