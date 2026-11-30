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
  type ReactNode,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Link from "next/link";
import {
  Clock,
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
  Utensils,
  X,
  type LucideIcon,
} from "lucide-react";
import type { CharacterItem, SearchResult } from "@repo/types";
import { activateCharacterButton } from "@/lib/copyActions";
import { warmGlyphs } from "@/lib/glyphWarmup";
import { loadEmojiIndex, loadSearchIndex } from "@/lib/searchIndex";
import { getSkinTone, onStorageEvent, SKIN_TONE_EVENT } from "@/lib/storage";
import { useSearchShortcut } from "@/lib/useSearchShortcut";
import { EAGER_IMAGES, EmojiGrid, type GridItem } from "./EmojiGrid";
import { SkinTonePicker } from "./SkinTonePicker";
import {
  ensureTabStop,
  nativeGlyphs,
  PreviewStrip,
  RECENT_SLUG,
  RecentSection,
  scrollToSection,
  sectionId,
  useActiveNavInView,
  usePickerTiles,
  usePreviewRegistry,
  useRecentItems,
  useScrollSpy,
  visibleGrids,
} from "./PickerParts";

export interface PickerSection {
  slug: string;
  name: string;
  count: number;
  items: GridItem[];
  /** A grid rendered by the server (a Server Component). Such a section is never filled here. */
  grid?: ReactNode;
  /** Set while a category's tiles are still being added in chunks. */
  filling?: boolean;
}

type SearchFn = (items: CharacterItem[], query: string, limit?: number) => SearchResult[];

const MAX_RESULTS = 120;
/** Must match the `gap` of .character-grid in globals.css. */
const GRID_GAP_PX = 2;
/** Tiles added per idle slot while a category streams in. */
const FILL_CHUNK = 80;
/** How far below the viewport a category starts filling, so it's usually ready before it's seen. */
const FILL_AHEAD = "0px 0px 400px 0px";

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

const nextIdle = () =>
  new Promise<void>((resolve) => {
    if ("requestIdleCallback" in window) requestIdleCallback(() => resolve(), { timeout: 500 });
    else setTimeout(resolve, 16);
  });

const groupByCategory = (all: CharacterItem[]) => {
  const byCategory = new Map<string, GridItem[]>();
  for (const item of all) {
    const list = byCategory.get(item.category) ?? [];
    list.push(item);
    byCategory.set(item.category, list);
  }
  return byCategory;
};

/**
 * The homepage emoji picker: sticky search + category bar, recently copied row and every
 * category as a labelled section. The first category is server-rendered; each of the others
 * streams in from the emoji index when it nears the viewport or the category bar jumps to it.
 */
export function EmojiPicker({ sections: initialSections }: { sections: PickerSection[] }) {
  const [sections, setSections] = useState(initialSections);
  const [indexFailed, setIndexFailed] = useState(false);
  const recent = useRecentItems();
  const [skinTone, setSkinToneState] = useState(0);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim());
  const [searchEngine, setSearchEngine] = useState<{ index: CharacterItem[]; run: SearchFn } | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [pendingJump, setPendingJump] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchPromiseRef = useRef<Promise<void> | null>(null);
  /** Asks for a category's tiles; `first` puts it ahead of categories already waiting. */
  const requestFillRef = useRef<(slug: string, first?: boolean) => void>(() => {});
  const { setPreviewRef, register: registerPreview } = usePreviewRegistry();

  const searching = query.trim().length > 0;
  useSearchShortcut(inputRef);
  usePickerTiles(rootRef, inputRef, setPreviewRef);
  const [activeSlug, setActiveSlug] = useScrollSpy(rootRef, toolbarRef, searching);
  useActiveNavInView(navRef, activeSlug);

  useEffect(() => {
    setSkinToneState(getSkinTone());
    return onStorageEvent<number>(SKIN_TONE_EVENT, setSkinToneState);
  }, []);

  // Categories are filled only when they're about to be seen: when one comes within FILL_AHEAD of
  // the viewport, or the category bar jumps to it (that one goes first). Filling all ~1,700 tiles
  // and their Twemoji images straight after load was the largest source of Total Blocking Time
  // (half of it in mobile Lighthouse), mostly for tiles nobody scrolled to. Each category's glyphs
  // are warmed off the main thread first (see lib/glyphWarmup), then its tiles go in, in chunks.
  useEffect(() => {
    let cancelled = false;
    let running = false;
    let byCategory: Map<string, GridItem[]> | null = null;
    const waiting = new Set(initialSections.filter((s) => s.items.length === 0 && !s.grid).map((s) => s.slug));
    const queue: string[] = [];

    const fill = async () => {
      if (running) return;
      running = true;
      if (!byCategory) {
        const all = await loadEmojiIndex();
        if (cancelled) return;
        if (all.length === 0) {
          setIndexFailed(true);
          return;
        }
        byCategory = groupByCategory(all);
      }
      for (let slug = queue.shift(); slug !== undefined; slug = queue.shift()) {
        const items = byCategory.get(slug) ?? [];
        await warmGlyphs(nativeGlyphs(items, getSkinTone()));
        for (let end = FILL_CHUNK; ; end += FILL_CHUNK) {
          await nextIdle();
          if (cancelled) return;
          const slice = end >= items.length ? items : items.slice(0, end);
          const filling = slice !== items;
          setSections((prev) => prev.map((s) => (s.slug === slug ? { ...s, items: slice, filling } : s)));
          if (!filling) break;
        }
      }
      running = false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const slug = (entry.target as HTMLElement).dataset.section;
          if (entry.isIntersecting && slug) request(slug);
        }
      },
      { rootMargin: FILL_AHEAD }
    );

    function request(slug: string, first = false) {
      if (waiting.delete(slug)) {
        const section = document.getElementById(sectionId(slug));
        if (section) observer.unobserve(section);
        if (first) queue.unshift(slug);
        else queue.push(slug);
        void fill();
      } else if (first) {
        // Already waiting behind others: move it to the front.
        const at = queue.indexOf(slug);
        if (at > 0) queue.unshift(...queue.splice(at, 1));
      }
    }

    requestFillRef.current = request;
    for (const slug of waiting) {
      const section = document.getElementById(sectionId(slug));
      if (section) observer.observe(section);
    }

    // The emoji index is not prefetched: it's fetched (once, cached in lib/searchIndex) when a
    // category nears the viewport, the category bar jumps to one, or the search box is used.

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  // Keep exactly one tile in the Tab order (roving tabindex) as grids appear and disappear.
  useEffect(() => ensureTabStop(rootRef.current), [sections, recent, searching, deferredQuery, searchEngine]);

  // Sections and focused tiles scroll to just below the sticky toolbar. Also measures the grid so
  // CSS can size sections that haven't rendered yet (see .picker-section--sized).
  useEffect(() => {
    const root = rootRef.current;
    const toolbar = toolbarRef.current;
    if (!root || !toolbar) return;
    // Observing `root` re-runs this on every fill chunk; only write when a value changed, so an
    // unchanged measurement doesn't invalidate style and layout again.
    const written = new Map<string, string>();
    const write = (name: string, value: string) => {
      if (written.get(name) === value) return;
      written.set(name, value);
      root.style.setProperty(name, value);
    };
    const observer = new ResizeObserver(() => {
      // Read everything first, then write, so this costs at most one layout.
      const sticky = toolbar.offsetHeight + 8;
      const grid = root.querySelector<HTMLElement>(".picker-section--sized .character-grid");
      const cell = grid?.querySelector<HTMLElement>("button[data-char]");
      const section = grid?.closest<HTMLElement>(".picker-section");
      const cols = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length : 0;
      // Sub-pixel sizes: whole pixels drift by up to ~0.5px a row, ~10px over a category.
      const row = cell ? cell.getBoundingClientRect().height + GRID_GAP_PX : 0;
      // Everything but the rows; the grid has one gap fewer than it has rows.
      const chrome = section && grid ? section.getBoundingClientRect().height - grid.getBoundingClientRect().height - GRID_GAP_PX : 0;

      write("--picker-sticky-offset", `${sticky}px`);
      if (cols > 0 && row > GRID_GAP_PX) {
        write("--picker-cols", String(cols));
        write("--picker-row", `${row}px`);
        write("--picker-section-chrome", `${chrome}px`);
      }
    });
    observer.observe(toolbar);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // A jump to a category that wasn't filled yet lands again once it is, in case anything moved.
  useEffect(() => {
    if (!pendingJump) return;
    const target = sections.find((s) => s.slug === pendingJump);
    const ready = !target || target.grid != null || (target.items.length > 0 && !target.filling);
    if (!ready && !indexFailed) return;
    scrollToSection(pendingJump);
    setPendingJump(null);
  }, [sections, pendingJump, indexFailed]);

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
    const target = sections.find((s) => s.slug === slug);
    if (target && target.grid == null && (target.items.length === 0 || target.filling)) {
      setPendingJump(slug);
      requestFillRef.current(slug, true);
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
            // Only categories filled in here, never the server-rendered one (see globals.css).
            skippable={section.items.length > 0 && initialSections[index]?.items.length === 0}
            failed={indexFailed && section.items.length === 0 && section.grid == null}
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

const CategorySection = memo(function CategorySection({
  section,
  skinTone,
  eagerImages,
  skippable,
  failed,
}: {
  section: PickerSection;
  skinTone: number;
  eagerImages: number;
  /** Skip rendering while far offscreen (content-visibility: auto). */
  skippable: boolean;
  failed: boolean;
}) {
  const headingId = `emoji-heading-${section.slug}`;
  return (
    <section
      id={sectionId(section.slug)}
      data-section={section.slug}
      className={[
        "picker-section picker-section--sized",
        skippable && "picker-section--skippable",
        section.filling && "picker-section--filling",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ "--count": section.count } as CSSProperties}
      aria-labelledby={headingId}
    >
      <div className="picker-section__header">
        <h2 id={headingId}>{section.name}</h2>
        <Link href={`/emoji/${section.slug}`} className="picker-section__action">
          {section.count} emoji →
        </Link>
      </div>
      {section.grid != null ? (
        section.grid
      ) : section.items.length > 0 ? (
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
