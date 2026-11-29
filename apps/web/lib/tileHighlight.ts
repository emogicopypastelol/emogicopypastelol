/**
 * Hover, keyboard-focus and "copied" feedback for emoji tiles, drawn on shared overlay elements
 * instead of on the tiles themselves.
 *
 * Why: color emoji fonts (Segoe UI Emoji's COLR glyphs in particular) are very slow to raster,
 * and any repaint of a tile — a hover tint, a press scale, a box-shadow pulse — makes the
 * compositor re-raster the strip of the grid around it, often 30+ glyphs. That cost
 * 300–1,500 ms per click (INP). The overlays live in their own compositor layers and only
 * move with `translate`, so the grid is never repainted for feedback.
 */

const TILE_SELECTOR = ".character-cell";

interface Overlay {
  el: HTMLDivElement | null;
  tile: HTMLElement | null;
}

const hover: Overlay = { el: null, tile: null };
const focus: Overlay = { el: null, tile: null };
const pulse: Overlay = { el: null, tile: null };
let listening = false;

function makeOverlay(className: string): HTMLDivElement {
  const el = document.createElement("div");
  el.className = className;
  el.setAttribute("aria-hidden", "true");
  document.body.append(el);
  return el;
}

function place(el: HTMLElement, tile: HTMLElement) {
  const r = tile.getBoundingClientRect();
  el.style.width = `${r.width}px`;
  el.style.height = `${r.height}px`;
  // The `translate` property (not `transform`) so the pulse can animate `scale` independently.
  el.style.translate = `${r.left + window.scrollX}px ${r.top + window.scrollY}px`;
}

function show(overlay: Overlay, tile: HTMLElement) {
  ensureOverlays();
  if (overlay.tile === tile) return;
  overlay.tile = tile;
  place(overlay.el!, tile);
  overlay.el!.classList.add("is-visible");
}

function hide(overlay: Overlay, tile?: HTMLElement) {
  if (tile && tile !== overlay.tile) return;
  overlay.tile = null;
  overlay.el?.classList.remove("is-visible");
}

/** Keeps an overlay on its tile after layout changes, or hides it if the tile is gone. */
function realign(overlay: Overlay) {
  if (!overlay.tile || !overlay.el) return;
  if (overlay.tile.isConnected) place(overlay.el, overlay.tile);
  else hide(overlay);
}

/** Creates the overlays; called when a grid attaches so the first hover does no setup work. */
export function ensureOverlays() {
  if (!hover.el?.isConnected) hover.el = makeOverlay("tile-highlight");
  if (!focus.el?.isConnected) focus.el = makeOverlay("tile-highlight tile-highlight--focus");
  if (!pulse.el?.isConnected) pulse.el = makeOverlay("tile-pulse");
  if (!listening) {
    listening = true;
    // Document-relative overlays stay aligned while the page scrolls, but not when a nested
    // scroller holding the tile (e.g. a horizontal row) scrolls, so hide them then.
    document.addEventListener(
      "scroll",
      (e) => {
        if (!(e.target instanceof Element)) return;
        for (const overlay of [hover, focus]) if (overlay.tile && e.target.contains(overlay.tile)) hide(overlay);
      },
      { capture: true, passive: true },
    );
    window.addEventListener("resize", () => [hover, focus, pulse].forEach(realign), { passive: true });
    // Content above can grow (e.g. "Recently copied" appearing after the first copy); keep the
    // overlays on their tiles. Runs after layout, so measuring here forces nothing extra.
    new ResizeObserver(() => [hover, focus, pulse].forEach(realign)).observe(document.body);
  }
  document.documentElement.setAttribute("data-tile-overlay", "");
}

export const isOverlayTile = (tile: Element | null): boolean => !!tile?.matches(TILE_SELECTOR);

/** Mouse hover tint. */
export const showTileHover = (tile: HTMLElement) => show(hover, tile);
export const hideTileHover = () => hide(hover);

/** Keyboard focus ring (only for :focus-visible). */
export const showTileFocus = (tile: HTMLElement) => show(focus, tile);
export const hideTileFocus = (tile?: HTMLElement) => hide(focus, tile);

const PULSE_MS = 600;

/** A short expanding ring over `tile`, without repainting the grid. */
export function pulseTile(tile: HTMLElement) {
  if (typeof HTMLElement.prototype.animate !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  ensureOverlays();
  const el = pulse.el!;
  place(el, tile);
  pulse.tile = tile;
  el.getAnimations().forEach((a) => a.cancel());
  const animation = el.animate(
    [
      { opacity: 1, scale: 0.92 },
      { opacity: 0, scale: 1.12 },
    ],
    { duration: PULSE_MS, easing: "ease-out" },
  );
  animation.onfinish = () => {
    if (pulse.tile === tile) pulse.tile = null;
  };
}
