"use client";

import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Link from "next/link";
import { Clock, Search, X } from "lucide-react";
import { activateCharacterButton } from "@/lib/copyActions";
import { isWideGlyph } from "@/lib/glyphs";
import { useSearchShortcut } from "@/lib/useSearchShortcut";
import { EmojiGrid, type GridItem } from "./EmojiGrid";
import {
  ensureTabStop,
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

export interface CollectionItem extends GridItem {
  /** Extra lowercase words the search matches (keywords, group and section names). */
  terms?: string;
}

export interface CollectionGroup {
  /** Sub-heading inside a section, e.g. "Brackets"; omitted for single-group sections. */
  label?: string;
  /** Wide cards (kaomoji, pairs, dividers) instead of square tiles. */
  wide: boolean;
  items: CollectionItem[];
}

export interface CollectionSection {
  slug: string;
  /** Section heading. */
  name: string;
  /** Short label in the sticky category bar. */
  navLabel: string;
  /** The section's own page, linked from its header. */
  href?: string;
  count: number;
  groups: CollectionGroup[];
}

const MAX_RESULTS = 200;

/**
 * The homepage picker's layout for every other collection (kaomoji, symbols, gaming names, bio
 * symbols, popular): sticky search + text category bar, Recently copied with Copy all, and each
 * section as a grid. Everything is server-rendered; search filters the page's own items.
 */
export function CollectionPicker({
  sections,
  noun,
  placeholder,
}: {
  sections: CollectionSection[];
  /** Plural noun for counts and messages, e.g. "kaomoji", "symbols". */
  noun: string;
  placeholder: string;
}) {
  const recent = useRecentItems();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const rootRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { setPreviewRef, register: registerPreview } = usePreviewRegistry();

  const searching = query.trim().length > 0;
  useSearchShortcut(inputRef);
  usePickerTiles(rootRef, inputRef, setPreviewRef);
  const [activeSlug, setActiveSlug] = useScrollSpy(rootRef, toolbarRef, searching);
  useActiveNavInView(navRef, activeSlug);

  // Each item once, with everything search should match folded into one lowercase string.
  const searchable = useMemo(() => {
    const seen = new Set<string>();
    const list: { item: CollectionItem; text: string }[] = [];
    for (const section of sections) {
      for (const group of section.groups) {
        for (const item of group.items) {
          if (seen.has(item.character)) continue;
          seen.add(item.character);
          const text = [item.name, item.terms, group.label, section.name, item.character].join(" ").toLowerCase();
          list.push({ item, text });
        }
      }
    }
    return list;
  }, [sections]);

  const results = useMemo(() => {
    if (!deferredQuery) return [];
    const words = deferredQuery.split(/\s+/);
    const matches = searchable.filter(({ text }) => words.every((word) => text.includes(word)));
    // Name matches first, then the rest in page order.
    const named = matches.filter(({ item }) => item.name.toLowerCase().includes(deferredQuery));
    const others = matches.filter((m) => !named.includes(m));
    return [...named, ...others].slice(0, MAX_RESULTS).map(({ item }) => item);
  }, [deferredQuery, searchable]);

  useEffect(() => ensureTabStop(rootRef.current), [recent, searching, results]);

  // Sections and focused tiles scroll to just below the sticky toolbar.
  useEffect(() => {
    const root = rootRef.current;
    const toolbar = toolbarRef.current;
    if (!root || !toolbar) return;
    const observer = new ResizeObserver(() => {
      root.style.setProperty("--picker-sticky-offset", `${toolbar.offsetHeight + 8}px`);
    });
    observer.observe(toolbar);
    return () => observer.disconnect();
  }, []);

  function onQueryChange(value: string) {
    setQuery(value);
    if (!value.trim()) return;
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
      const top = root.querySelector<HTMLElement>("#collection-results button[data-char]");
      if (top) activateCharacterButton(top);
    }
  }

  function onNavClick(e: ReactMouseEvent<HTMLAnchorElement>, slug: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setQuery("");
    setActiveSlug(slug);
    requestAnimationFrame(() => scrollToSection(slug));
  }

  const narrowResults = results.filter((item) => !isWideGlyph(item.character));
  const wideResults = results.filter((item) => isWideGlyph(item.character));

  return (
    <div ref={rootRef} className="emoji-picker">
      <div ref={toolbarRef} className="picker-toolbar">
        <div className="picker-toolbar__row">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={18} aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              className="search-input"
              placeholder={placeholder}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={onSearchKeyDown}
              maxLength={200}
              autoComplete="off"
              spellCheck={false}
              aria-label={`Search ${noun}`}
              aria-controls={searching ? "collection-results" : undefined}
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
        </div>

        <nav ref={navRef} className="picker-nav picker-nav--text" aria-label={`${noun} categories`}>
          <a
            href={`#${sectionId(RECENT_SLUG)}`}
            data-nav={RECENT_SLUG}
            className="picker-nav__item"
            aria-current={!searching && activeSlug === RECENT_SLUG ? "true" : undefined}
            title="Recently copied"
            aria-label="Recently copied"
            onClick={(e) => onNavClick(e, RECENT_SLUG)}
          >
            <Clock size={17} aria-hidden="true" />
          </a>
          {sections.map(({ slug, navLabel }) => (
            <a
              key={slug}
              href={`#${sectionId(slug)}`}
              data-nav={slug}
              className="picker-nav__item"
              aria-current={!searching && activeSlug === slug ? "true" : undefined}
              onClick={(e) => onNavClick(e, slug)}
            >
              <span className="picker-nav__label">{navLabel}</span>
            </a>
          ))}
        </nav>

        <PreviewStrip register={registerPreview} />
      </div>

      <div hidden={searching}>
        <RecentSection items={recent} emptyText="Anything you copy will show up here." />
        {sections.map((section) => (
          <CollectionSectionView key={section.slug} section={section} />
        ))}
      </div>

      {searching && (
        <div id="collection-results" className="picker-results">
          {results.length === 0 ? (
            <div className="picker-empty">
              <p>
                No {noun} found for &ldquo;{query.trim()}&rdquo;.
              </p>
            </div>
          ) : (
            <>
              <p className="picker-status">
                {results.length} result{results.length === 1 ? "" : "s"} · Enter copies the first
              </p>
              {narrowResults.length > 0 && (
                <div className="picker-group">
                  <EmojiGrid items={narrowResults} roving />
                </div>
              )}
              {wideResults.length > 0 && (
                <div className="picker-group">
                  <EmojiGrid items={wideResults} isKaomoji roving />
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function CollectionSectionView({ section }: { section: CollectionSection }) {
  const headingId = `emoji-heading-${section.slug}`;
  return (
    <section id={sectionId(section.slug)} data-section={section.slug} className="picker-section" aria-labelledby={headingId}>
      <div className="picker-section__header">
        <h2 id={headingId}>{section.name}</h2>
        {section.href && (
          <Link href={section.href} className="picker-section__action">
            {section.count} →
          </Link>
        )}
      </div>
      {section.groups.map((group, index) => (
        <div key={group.label ?? index} className="picker-group">
          {group.label && <h3 className="picker-group__label">{group.label}</h3>}
          <EmojiGrid items={group.items} isKaomoji={group.wide} roving />
        </div>
      ))}
    </section>
  );
}
