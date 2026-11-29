"use client";

import {
  memo,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Link from "next/link";
import {
  Clock,
  Copy,
  Flag,
  Gamepad2,
  Hand,
  Lightbulb,
  Loader2,
  PawPrint,
  Plane,
  Search,
  Shapes,
  Smile,
  Trash2,
  Utensils,
  X,
  type LucideIcon,
} from "lucide-react";
import type { CharacterItem, SearchResult, TrayItem } from "@repo/types";
import { activateCharacterButton, copyAll } from "@/lib/copyActions";
import { shouldRenderTwemoji } from "@/lib/flags";
import { warmGlyphs } from "@/lib/glyphWarmup";
import { attachGridInteractions } from "@/lib/gridInteractions";
import { applySkinTone } from "@/lib/skinTone";
import { loadEmojiIndex, loadSearchIndex } from "@/lib/searchIndex";
import {
  clearRecent,
  getRecentItems,
  getSkinTone,
  onStorageEvent,
  RECENT_UPDATED_EVENT,
  SKIN_TONE_EVENT,
} from "@/lib/storage";
import { useSearchShortcut } from "@/lib/useSearchShortcut";
import { EmojiGlyph } from "./EmojiGlyph";
import { EmojiGrid, type GridItem } from "./EmojiGrid";
import { SkinTonePicker } from "./SkinTonePicker";

export interface PickerSection {
  slug: string;
  name: string;
  count: number;
  items: GridItem[];
}

interface Preview {
  character: string;
  name: string;
  id: string;
}

type SearchFn = (items: CharacterItem[], query: string, limit?: number) => SearchResult[];

const RECENT_SLUG = "recent";
const MAX_RESULTS = 120;
const EAGER_IMAGES = 24;
/** Must match the `gap` of .character-grid in globals.css. */
const GRID_GAP_PX = 2;
/** Tiles added per idle slot while the remaining categories stream in. */
const FILL_CHUNK = 80;

const NAV: { slug: string; label: string; icon: LucideIcon }[] = [
  { slug: RECENT_SLUG, label: "Recent", icon: Clock },
  { slug: "smileys-emotion", label: "Smileys", icon: Smile },
  { slug: "people-body", label: "People", icon: Hand },
  { slug: "animals-nature", label: "Animals", icon: PawPrint },
  { slug: "food-drink", label: "Food", icon: Utensils },
  { slug: "travel-places", label: "Travel", icon: Plane },
  { slug: "activities", label: "Activities", icon: Gamepad2 },
  { slug: "objects", label: "Objects", icon: Lightbulb },
  { slug: "symbols", label: "Symbols", icon: Shapes },
  { slug: "flags", label: "Flags", icon: Flag },
];

const ARROW_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]);

const sectionId = (slug: string) => `emoji-section-${slug}`;

const nextIdle = () =>
  new Promise<void>((resolve) => {
    if ("requestIdleCallback" in window) requestIdleCallback(() => resolve(), { timeout: 500 });
    else setTimeout(resolve, 16);
  });

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The characters a grid will draw with the emoji font (Twemoji images need no warm-up). */
const nativeGlyphs = (items: { character: string; skinToneSupport?: GridItem["skinToneSupport"] }[], tone: number) =>
  items
    .map((item) => (item.skinToneSupport ? applySkinTone(item.character, tone) : item.character))
    .filter((character) => !shouldRenderTwemoji(character));

/** "thumbs-up" → "Thumbs up"; recents only store the character and its id. */
const nameFromId = (id: string) => {
  const words = id.replace(/^sym-/, "").replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * The homepage emoji picker: sticky search + category bar, recently copied row and every
 * category as a labelled section. The first category is server-rendered; the rest stream in
 * from the emoji index right after load, one section per idle slot.
 */
export function EmojiPicker({ sections: initialSections }: { sections: PickerSection[] }) {
  const [sections, setSections] = useState(initialSections);
  const [allLoaded, setAllLoaded] = useState(false);
  const [recent, setRecent] = useState<TrayItem[]>([]);
  const [skinTone, setSkinToneState] = useState(0);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim());
  const [searchEngine, setSearchEngine] = useState<{ index: CharacterItem[]; run: SearchFn } | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [activeSlug, setActiveSlug] = useState(RECENT_SLUG);
  const [pendingJump, setPendingJump] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchPromiseRef = useRef<Promise<void> | null>(null);
  /** Categories still to be filled, in order. */
  const fillQueueRef = useRef<string[]>([]);
  const setPreviewRef = useRef<(preview: Preview | null) => void>(() => {});

  const searching = query.trim().length > 0;
  useSearchShortcut(inputRef);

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
    setSkinToneState(getSkinTone());
    const offRecent = onStorageEvent<TrayItem[]>(RECENT_UPDATED_EVENT, (items) => {
      updated = true;
      syncRecent(items);
    });
    const offTone = onStorageEvent<number>(SKIN_TONE_EVENT, setSkinToneState);
    return () => {
      offRecent();
      offTone();
    };
  }, []);

  // Fill the remaining categories without long main-thread tasks: each category's glyphs are
  // warmed off the main thread first (see lib/glyphWarmup), then its tiles go in, in chunks.
  // A category the user jumps to moves to the front of the queue.
  useEffect(() => {
    let cancelled = false;
    const queue = initialSections.filter((s) => s.items.length === 0).map((s) => s.slug);
    fillQueueRef.current = queue;
    loadEmojiIndex().then(async (all) => {
      const byCategory = new Map<string, GridItem[]>();
      for (const item of all) {
        const list = byCategory.get(item.category) ?? [];
        list.push(item);
        byCategory.set(item.category, list);
      }
      const tone = getSkinTone();
      for (let slug = queue.shift(); slug !== undefined; slug = queue.shift()) {
        const items = byCategory.get(slug) ?? [];
        await warmGlyphs(nativeGlyphs(items, tone));
        for (let end = FILL_CHUNK; ; end += FILL_CHUNK) {
          await nextIdle();
          if (cancelled) return;
          const slice = end >= items.length ? items : items.slice(0, end);
          setSections((prev) => prev.map((s) => (s.slug === slug ? { ...s, items: slice } : s)));
          if (slice === items) break;
        }
      }
      if (!cancelled) setAllLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // One set of listeners for copy, preview and arrow-key navigation across every grid.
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
  }, []);

  // Keep exactly one tile in the Tab order (roving tabindex) as grids appear and disappear.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const current = root.querySelector<HTMLElement>('button[data-char][tabindex="0"]');
    if (current && isShown(current)) return;
    current?.setAttribute("tabindex", "-1");
    visibleGrids(root)[0]?.querySelector("button[data-char]")?.setAttribute("tabindex", "0");
  }, [sections, recent, searching, deferredQuery, searchEngine]);

  // Sections and focused tiles scroll to just below the sticky toolbar. Also measures the grid so
  // CSS can size sections that haven't rendered yet (see .picker-section--sized).
  useEffect(() => {
    const root = rootRef.current;
    const toolbar = toolbarRef.current;
    if (!root || !toolbar) return;
    const observer = new ResizeObserver(() => {
      // Read everything first, then write, so this costs at most one layout.
      const sticky = toolbar.offsetHeight + 8;
      const grid = root.querySelector<HTMLElement>(".picker-section--sized .character-grid");
      const cell = grid?.querySelector<HTMLElement>("button[data-char]");
      const section = grid?.closest<HTMLElement>(".picker-section");
      const cols = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length : 0;
      const row = cell ? cell.offsetHeight + GRID_GAP_PX : 0;
      const chrome = section && grid ? section.offsetHeight - grid.offsetHeight : 0;

      root.style.setProperty("--picker-sticky-offset", `${sticky}px`);
      if (cols > 0 && row > GRID_GAP_PX) {
        root.style.setProperty("--picker-cols", String(cols));
        root.style.setProperty("--picker-row", `${row}px`);
        root.style.setProperty("--picker-section-chrome", `${chrome}px`);
      }
    });
    observer.observe(toolbar);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Scroll-spy: the active category is the last section whose top has passed the toolbar.
  useEffect(() => {
    if (searching) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = rootRef.current;
      if (!root) return;
      const line = (toolbarRef.current?.getBoundingClientRect().bottom ?? 0) + 12;
      let current = RECENT_SLUG;
      for (const section of root.querySelectorAll<HTMLElement>("[data-section]")) {
        if (section.getBoundingClientRect().top > line) break;
        current = section.dataset.section ?? current;
      }
      setActiveSlug(current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [searching]);

  // Keep the active category visible in the horizontally scrolling bar on phones.
  useEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector<HTMLElement>(`[data-nav="${activeSlug}"]`);
    if (!nav || !item) return;
    const outOfView = item.offsetLeft < nav.scrollLeft || item.offsetLeft + item.offsetWidth > nav.scrollLeft + nav.clientWidth;
    if (outOfView) nav.scrollTo({ left: item.offsetLeft - (nav.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [activeSlug]);

  // A jump made before every section was filled lands again once the layout above it is final.
  useEffect(() => {
    if (!allLoaded || !pendingJump) return;
    scrollToSection(pendingJump);
    setPendingJump(null);
  }, [allLoaded, pendingJump]);

  const ensureSearch = useCallback(() => {
    searchPromiseRef.current ??= (async () => {
      setSearchLoading(true);
      try {
        const [index, { search }] = await Promise.all([loadSearchIndex(), import("@repo/search")]);
        setSearchEngine({ index, run: search });
      } catch {
        searchPromiseRef.current = null;
      } finally {
        setSearchLoading(false);
      }
    })();
  }, []);

  const results = useMemo(
    () => (deferredQuery && searchEngine ? searchEngine.run(searchEngine.index, deferredQuery, MAX_RESULTS) : []),
    [deferredQuery, searchEngine]
  );

  const registerPreview = useCallback((setter: (preview: Preview | null) => void) => {
    setPreviewRef.current = setter;
  }, []);

  function onQueryChange(value: string) {
    setQuery(value);
    if (!value.trim()) return;
    ensureSearch();
    // Results replace the sections; if the user had scrolled deep, bring the top of them into view.
    const pickerTop = (rootRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
    if (!searching && window.scrollY > pickerTop) window.scrollTo({ top: pickerTop });
  }

  function onSearchKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    const root = rootRef.current;
    if (!root) return;
    if (e.key === "Escape") {
      if (query) setQuery("");
      else inputRef.current?.blur();
    } else if (e.key === "ArrowDown") {
      const first = visibleGrids(root)[0]?.querySelector<HTMLElement>("button[data-char]");
      if (!first) return;
      e.preventDefault();
      first.focus();
    } else if (e.key === "Enter" && searching) {
      // Enter copies the top result, so "fire⏎" is all it takes.
      const top = root.querySelector<HTMLElement>("#emoji-picker-results button[data-char]");
      if (top) activateCharacterButton(top);
    }
  }

  function onNavClick(e: ReactMouseEvent<HTMLAnchorElement>, slug: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setQuery("");
    setActiveSlug(slug);
    if (!allLoaded) {
      setPendingJump(slug);
      const queue = fillQueueRef.current;
      const queued = queue.indexOf(slug);
      if (queued > 0) queue.unshift(...queue.splice(queued, 1));
    }
    requestAnimationFrame(() => scrollToSection(slug));
  }

  return (
    <div ref={rootRef} className="emoji-picker">
      <div ref={toolbarRef} className="picker-toolbar">
        <div className="picker-toolbar__row">
          <div className="search-input-wrapper">
            {searchLoading ? (
              <Loader2 className="search-icon animate-spin" size={18} aria-hidden="true" />
            ) : (
              <Search className="search-icon" size={18} aria-hidden="true" />
            )}
            <input
              ref={inputRef}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              className="search-input"
              placeholder="Search emoji — try “laugh”, “fire”, “check”"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onFocus={ensureSearch}
              onKeyDown={onSearchKeyDown}
              maxLength={200}
              autoComplete="off"
              spellCheck={false}
              aria-label="Search emoji"
              // The results element only exists while searching; an IDREF to nothing is invalid ARIA.
              aria-controls={searching ? "emoji-picker-results" : undefined}
            />
            {query ? (
              <button
                type="button"
                className="search-clear"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
              >
                <X size={18} />
              </button>
            ) : (
              <kbd className="search-kbd" aria-hidden="true">/</kbd>
            )}
          </div>
          <SkinTonePicker tone={skinTone} />
        </div>

        <nav ref={navRef} className="picker-nav" aria-label="Emoji categories">
          {NAV.map(({ slug, label, icon: Icon }) => (
            <a
              key={slug}
              href={slug === RECENT_SLUG ? `#${sectionId(slug)}` : `/emoji/${slug}`}
              data-nav={slug}
              className="picker-nav__item"
              aria-current={!searching && activeSlug === slug ? "true" : undefined}
              title={label}
              // "Symbols" here is the emoji category; the navbar's "Symbols" is a different page.
              aria-label={`${label} emoji`}
              onClick={(e) => onNavClick(e, slug)}
            >
              <Icon size={19} aria-hidden="true" />
              <span className="picker-nav__label">{label}</span>
            </a>
          ))}
        </nav>

        <PreviewStrip register={registerPreview} />
      </div>

      <div hidden={searching}>
        <RecentSection items={recent} />
        {sections.map((section, index) => (
          <CategorySection
            key={section.slug}
            section={section}
            skinTone={skinTone}
            eagerImages={index === 0 ? EAGER_IMAGES : 0}
            failed={allLoaded && section.items.length === 0}
          />
        ))}
      </div>

      {searching && (
        <SearchResults
          query={query.trim()}
          results={results}
          skinTone={skinTone}
          pending={searchLoading || !searchEngine || deferredQuery !== query.trim()}
        />
      )}
    </div>
  );
}

function scrollToSection(slug: string) {
  document.getElementById(sectionId(slug))?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

const RecentSection = memo(function RecentSection({ items }: { items: TrayItem[] }) {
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
              title="Copy every recently copied emoji at once"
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
        <p className="picker-recent-empty">Emoji you copy will show up here.</p>
      )}
    </section>
  );
});

const CategorySection = memo(function CategorySection({
  section,
  skinTone,
  eagerImages,
  failed,
}: {
  section: PickerSection;
  skinTone: number;
  eagerImages: number;
  failed: boolean;
}) {
  const headingId = `emoji-heading-${section.slug}`;
  return (
    <section
      id={sectionId(section.slug)}
      data-section={section.slug}
      className="picker-section picker-section--sized"
      style={{ "--count": section.count } as CSSProperties}
      aria-labelledby={headingId}
    >
      <div className="picker-section__header">
        <h2 id={headingId}>{section.name}</h2>
        <Link href={`/emoji/${section.slug}`} className="picker-section__action">
          {section.count} emoji →
        </Link>
      </div>
      {section.items.length > 0 ? (
        <EmojiGrid items={section.items} skinTone={skinTone} eagerImages={eagerImages} roving />
      ) : (
        <p className={failed ? "picker-status" : "picker-status picker-status--loading"}>
          {failed ? (
            <>
              Couldn&apos;t load this category. <Link href={`/emoji/${section.slug}`}>Open it on its own page</Link>.
            </>
          ) : (
            "Loading…"
          )}
        </p>
      )}
    </section>
  );
});

function SearchResults({
  query,
  results,
  skinTone,
  pending,
}: {
  query: string;
  results: SearchResult[];
  skinTone: number;
  pending: boolean;
}) {
  if (results.length === 0) {
    return (
      <div id="emoji-picker-results" className="picker-empty">
        {pending ? (
          <p>Searching…</p>
        ) : (
          <>
            <p>No emoji found for &ldquo;{query}&rdquo;.</p>
            <p className="picker-empty__hint">Try &ldquo;laugh&rdquo;, &ldquo;heart&rdquo;, &ldquo;check&rdquo; or &ldquo;party&rdquo;.</p>
          </>
        )}
      </div>
    );
  }

  const emoji = results.filter((r) => r.item.type !== "kaomoji").map((r) => r.item);
  const kaomoji = results.filter((r) => r.item.type === "kaomoji").map((r) => r.item);

  return (
    <div id="emoji-picker-results" className="picker-results">
      <p className="picker-status">
        {results.length === MAX_RESULTS ? `Top ${MAX_RESULTS}` : results.length} result{results.length === 1 ? "" : "s"} · Enter
        copies the first
      </p>
      {emoji.length > 0 && <EmojiGrid items={emoji} skinTone={skinTone} eagerImages={EAGER_IMAGES} roving />}
      {kaomoji.length > 0 && (
        <section className="picker-section" aria-label="Kaomoji results">
          <div className="picker-section__header">
            <h2>Kaomoji</h2>
          </div>
          <EmojiGrid items={kaomoji} isKaomoji roving />
        </section>
      )}
    </div>
  );
}

function PreviewStrip({ register }: { register: (setter: (preview: Preview | null) => void) => void }) {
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
          <code className="picker-preview__code">:{preview.id.replace(/^sym-/, "").replace(/-/g, "_")}:</code>
        </>
      ) : (
        <span className="picker-preview__hint">
          Click to copy · Arrow keys to move · <kbd>/</kbd> to search
        </span>
      )}
    </div>
  );
}

/**
 * Whether an element is rendered (not under display:none / [hidden]). checkVisibility only needs
 * style, so unlike getClientRects it doesn't force a layout of the whole picker.
 */
const isShown = (el: HTMLElement) =>
  typeof el.checkVisibility === "function" ? el.checkVisibility() : el.getClientRects().length > 0;

function visibleGrids(root: HTMLElement): HTMLElement[] {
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
