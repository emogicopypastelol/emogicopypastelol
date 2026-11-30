"use client";

import { memo, useEffect, useRef, useState, type RefObject } from "react";
import { Copy, Trash2 } from "lucide-react";
import type { TrayItem } from "@repo/types";
import { copyAll } from "@/lib/copyActions";
import { shouldRenderTwemoji } from "@/lib/flags";
import { warmGlyphs } from "@/lib/glyphWarmup";
import { attachGridInteractions } from "@/lib/gridInteractions";
import { applySkinTone } from "@/lib/skinTone";
import { clearRecent, getRecentItems, onStorageEvent, RECENT_UPDATED_EVENT } from "@/lib/storage";
import { EmojiGlyph } from "./EmojiGlyph";
import { EmojiGrid, type GridItem } from "./EmojiGrid";

/**
 * Pieces shared by the homepage EmojiPicker and the CollectionPicker pages (kaomoji, symbols,
 * gaming names…): the Recently copied row, the hover preview strip, tile interactions,
 * arrow-key navigation and the category bar's scroll-spy.
 */

export const RECENT_SLUG = "recent";

/** Section element id. "emoji-section-recent" is also hidden by CSS for visitors with no recents. */
export const sectionId = (slug: string) => `emoji-section-${slug}`;

export interface Preview {
  character: string;
  name: string;
  id: string;
}

const ARROW_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs `callback` just after the next frame is painted, when layout is already up to date, so
 * measuring there doesn't force a synchronous layout (as reading it in an effect right after a
 * commit does). Returns a cancel function.
 */
function afterNextPaint(callback: () => void): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const frame = requestAnimationFrame(() => {
    timer = setTimeout(callback, 0);
  });
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
  };
}

export function scrollToSection(slug: string) {
  document.getElementById(sectionId(slug))?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

/** The characters a grid will draw with the emoji font (Twemoji images need no warm-up). */
export const nativeGlyphs = (items: { character: string; skinToneSupport?: GridItem["skinToneSupport"] }[], tone: number) =>
  items
    .map((item) => (item.skinToneSupport ? applySkinTone(item.character, tone) : item.character))
    .filter((character) => !shouldRenderTwemoji(character));

/** "thumbs-up" → "Thumbs up"; recents only store the character and its id. */
const nameFromId = (id: string) => {
  const words = id.replace(/^sym-/, "").replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** Recently copied items, kept in sync with every copy on the page (and the pre-paint attribute). */
export function useRecentItems(): TrayItem[] {
  const [recent, setRecent] = useState<TrayItem[]>([]);
  useEffect(() => {
    // The layout's pre-paint script sets data-has-recent too; keep it in sync from here on.
    const syncRecent = (items: TrayItem[]) => {
      setRecent(items);
      document.documentElement.toggleAttribute("data-has-recent", items.length > 0);
    };
    // The row's height is already reserved, so waiting for warm glyphs shifts nothing.
    let updated = false;
    const initialRecent = getRecentItems();
    void warmGlyphs(nativeGlyphs(initialRecent, 0)).then(() => {
      if (!updated) syncRecent(initialRecent);
    });
    return onStorageEvent<TrayItem[]>(RECENT_UPDATED_EVENT, (items) => {
      updated = true;
      syncRecent(items);
    });
  }, []);
  return recent;
}

/**
 * One set of listeners for copy, preview, roving tabindex and arrow-key navigation across
 * every grid inside `rootRef`. Escape on a tile returns to the search box.
 */
export function usePickerTiles(
  rootRef: RefObject<HTMLElement | null>,
  inputRef: RefObject<HTMLInputElement | null>,
  setPreviewRef: RefObject<(preview: Preview | null) => void>
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const detach = attachGridInteractions(root);

    // pointerover fires for every child element; only update when the tile actually changes.
    let lastTile: HTMLElement | null = null;
    const showPreview = (e: Event) => {
      const tile = (e.target as Element).closest?.<HTMLElement>("button[data-char]");
      if (!tile?.dataset.char || tile === lastTile) return;
      lastTile = tile;
      setPreviewRef.current({ character: tile.dataset.char, name: tile.dataset.name ?? "", id: tile.dataset.id ?? "" });
    };

    // Whichever tile has focus (keyboard, click or script) becomes the single Tab stop.
    const claimTabStop = (e: FocusEvent) => {
      const tile = (e.target as Element).closest?.<HTMLElement>("button[data-char]");
      if (!tile) return;
      for (const other of root.querySelectorAll<HTMLElement>('button[data-char][tabindex="0"]')) other.tabIndex = -1;
      tile.tabIndex = 0;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tile = (e.target as Element).closest?.<HTMLElement>("button[data-char]");
      if (!tile) return;
      if (e.key === "Escape") {
        inputRef.current?.focus();
        return;
      }
      if (!ARROW_KEYS.has(e.key)) return;
      const next = findNextTile(root, tile, e.key);
      if (!next) return;
      e.preventDefault();
      next.focus();
    };

    root.addEventListener("pointerover", showPreview);
    root.addEventListener("focusin", showPreview);
    root.addEventListener("focusin", claimTabStop);
    root.addEventListener("keydown", onKeyDown);
    return () => {
      detach();
      root.removeEventListener("pointerover", showPreview);
      root.removeEventListener("focusin", showPreview);
      root.removeEventListener("focusin", claimTabStop);
      root.removeEventListener("keydown", onKeyDown);
    };
  }, [rootRef, inputRef, setPreviewRef]);
}

/** Keeps exactly one visible tile in the Tab order (roving tabindex) as grids appear and disappear. */
export function ensureTabStop(root: HTMLElement | null) {
  if (!root) return;
  const current = root.querySelector<HTMLElement>('button[data-char][tabindex="0"]');
  if (current && isShown(current)) return;
  current?.setAttribute("tabindex", "-1");
  visibleGrids(root)[0]?.querySelector("button[data-char]")?.setAttribute("tabindex", "0");
}

/** Scroll-spy: the active category is the last section whose top has passed the toolbar. */
export function useScrollSpy(
  rootRef: RefObject<HTMLElement | null>,
  toolbarRef: RefObject<HTMLElement | null>,
  paused: boolean
) {
  const [activeSlug, setActiveSlug] = useState(RECENT_SLUG);
  useEffect(() => {
    if (paused) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = rootRef.current;
      if (!root) return;
      const line = (toolbarRef.current?.getBoundingClientRect().bottom ?? 0) + 12;
      let current = RECENT_SLUG;
      for (const section of root.querySelectorAll<HTMLElement>("[data-section]")) {
        if (!isShown(section)) continue;
        if (section.getBoundingClientRect().top > line) break;
        current = section.dataset.section ?? current;
      }
      setActiveSlug(current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    // Not synchronously: right after hydration that read forced a layout of the whole picker.
    const cancelInitial = afterNextPaint(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelInitial();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [rootRef, toolbarRef, paused]);
  return [activeSlug, setActiveSlug] as const;
}

/** Keeps the active category visible in the horizontally scrolling bar on phones. */
export function useActiveNavInView(navRef: RefObject<HTMLElement | null>, activeSlug: string) {
  useEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector<HTMLElement>(`[data-nav="${activeSlug}"]`);
    if (!nav || !item) return;
    // Measured after paint, not in the effect itself, so it never forces a layout.
    return afterNextPaint(() => {
      const outOfView = item.offsetLeft < nav.scrollLeft || item.offsetLeft + item.offsetWidth > nav.scrollLeft + nav.clientWidth;
      if (outOfView) nav.scrollTo({ left: item.offsetLeft - (nav.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
    });
  }, [navRef, activeSlug]);
}

export const RecentSection = memo(function RecentSection({
  items,
  emptyText = "Emoji you copy will show up here.",
}: {
  items: TrayItem[];
  emptyText?: string;
}) {
  const gridItems = items.map((item) => ({ id: item.id, character: item.character, name: nameFromId(item.id), category: "" }));
  return (
    <section id={sectionId(RECENT_SLUG)} data-section={RECENT_SLUG} className="picker-section" aria-labelledby="emoji-heading-recent">
      <div className="picker-section__header">
        <h2 id="emoji-heading-recent">Recently copied</h2>
        {items.length > 0 && (
          <div className="picker-section__actions">
            <button
              type="button"
              className="picker-pill picker-pill--primary"
              onClick={() => copyAll(items)}
              title="Copy everything you recently copied at once"
            >
              <Copy size={14} strokeWidth={2.25} aria-hidden="true" />
              Copy all
              <span className="picker-pill__count">{items.length}</span>
            </button>
            <button
              type="button"
              className="picker-pill picker-pill--danger"
              onClick={clearRecent}
              title="Clear recently copied"
            >
              <Trash2 size={14} strokeWidth={2.25} aria-hidden="true" />
              Clear
            </button>
          </div>
        )}
      </div>
      {gridItems.length > 0 ? (
        <EmojiGrid items={gridItems} layout="row" roving />
      ) : (
        <p className="picker-recent-empty">{emptyText}</p>
      )}
    </section>
  );
});

export function PreviewStrip({
  register,
  hint = "Click to copy · Arrow keys to move",
}: {
  register: (setter: (preview: Preview | null) => void) => void;
  hint?: string;
}) {
  const [preview, setPreview] = useState<Preview | null>(null);
  useEffect(() => register(setPreview), [register]);

  // Fixed height and outside the grid, so hovering never moves a tile. Hidden on touch screens.
  return (
    <div className="picker-preview" aria-hidden="true">
      {preview ? (
        <>
          <span className="picker-preview__glyph emoji-char">
            <EmojiGlyph character={preview.character} name={preview.name} />
          </span>
          <span className="picker-preview__name">{preview.name}</span>
        </>
      ) : (
        <span className="picker-preview__hint">
          {hint} · <kbd>/</kbd> to search
        </span>
      )}
    </div>
  );
}

/** A ref holding the preview setter that PreviewStrip registers, plus the stable register callback. */
export function usePreviewRegistry() {
  const setPreviewRef = useRef<(preview: Preview | null) => void>(() => {});
  const [register] = useState(() => (setter: (preview: Preview | null) => void) => {
    setPreviewRef.current = setter;
  });
  return { setPreviewRef, register };
}

/**
 * Whether an element is rendered (not under display:none / [hidden]). checkVisibility only needs
 * style, so unlike getClientRects it doesn't force a layout of the whole picker.
 */
export const isShown = (el: HTMLElement) =>
  typeof el.checkVisibility === "function" ? el.checkVisibility() : el.getClientRects().length > 0;

export function visibleGrids(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>("[data-emoji-grid]")].filter(isShown);
}

function columnCount(grid: HTMLElement): number {
  if (grid.dataset.emojiGrid === "row") return Number.POSITIVE_INFINITY;
  return getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
}

const tilesOf = (grid: HTMLElement) => [...grid.querySelectorAll<HTMLElement>("button[data-char]")];

/** Moves through the grid like a spreadsheet, continuing into the next/previous section. */
function findNextTile(root: HTMLElement, tile: HTMLElement, key: string): HTMLElement | null {
  const grid = tile.closest<HTMLElement>("[data-emoji-grid]");
  if (!grid) return null;
  const grids = visibleGrids(root);
  const gridIndex = grids.indexOf(grid);
  const tiles = tilesOf(grid);
  const index = tiles.indexOf(tile);
  const cols = columnCount(grid);
  const column = Number.isFinite(cols) ? index % cols : index;
  const prevGrid = grids[gridIndex - 1];
  const nextGrid = grids[gridIndex + 1];

  switch (key) {
    case "ArrowRight":
      return tiles[index + 1] ?? (nextGrid ? tilesOf(nextGrid)[0] ?? null : null);
    case "ArrowLeft":
      return tiles[index - 1] ?? (prevGrid ? tilesOf(prevGrid).at(-1) ?? null : null);
    case "Home":
      return tiles[0] ?? null;
    case "End":
      return tiles.at(-1) ?? null;
    case "ArrowDown": {
      if (index + cols < tiles.length) return tiles[index + cols] ?? null;
      const lastRow = Number.isFinite(cols) ? Math.floor((tiles.length - 1) / cols) : 0;
      const row = Number.isFinite(cols) ? Math.floor(index / cols) : 0;
      if (row < lastRow) return tiles.at(-1) ?? null;
      if (!nextGrid) return null;
      const below = tilesOf(nextGrid);
      return below[Math.min(column, below.length - 1)] ?? null;
    }
    case "ArrowUp": {
      if (Number.isFinite(cols) && index - cols >= 0) return tiles[index - cols] ?? null;
      if (!prevGrid) return null;
      const above = tilesOf(prevGrid);
      const aboveCols = columnCount(prevGrid);
      const lastRowStart = Number.isFinite(aboveCols) ? Math.floor((above.length - 1) / aboveCols) * aboveCols : 0;
      return above[Math.min(lastRowStart + column, above.length - 1)] ?? null;
    }
    default:
      return null;
  }
}
