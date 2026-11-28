"use client";

import { useState, useRef, useCallback, useEffect, type KeyboardEvent, type ComponentType } from "react";
import { Search, X, Loader2 } from "lucide-react";
import type { CharacterItem, SearchResult } from "@repo/types";
import { loadSearchIndex, getCachedSearchIndex } from "@/lib/searchIndex";

const MAX_RESULTS = 60;

/**
 * Instant client-side search. The search index, the search code and the result grid are all
 * loaded lazily, on first focus or keystroke, to keep them out of the initial bundle.
 */
export function SearchBox({
  autoFocus = false,
  className = "",
}: {
  autoFocus?: boolean;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoadingIndex, setIsLoadingIndex] = useState(false);
  const [isLoadingSearch, setIsLoadingSearch] = useState(false);
  const [GridComponent, setGridComponent] = useState<ComponentType<{ items: CharacterItem[] }> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Latest typed query; async work for an older query checks this and drops its result.
  const pendingQueryRef = useRef("");
  const gridLoadingRef = useRef(false);
  const gridLoadedRef = useRef(false);

  const ensureIndexLoaded = useCallback(async (): Promise<CharacterItem[]> => {
    const cached = getCachedSearchIndex();
    if (cached) return cached;

    setIsLoadingIndex(true);
    try {
      return await loadSearchIndex();
    } finally {
      setIsLoadingIndex(false);
    }
  }, []);

  useEffect(() => {
    if (!autoFocus) return;
    inputRef.current?.focus();
    ensureIndexLoaded();
  }, [autoFocus, ensureIndexLoaded]);

  async function performSearch(value: string, items: CharacterItem[]) {
    setIsLoadingSearch(true);
    try {
      const { search } = await import("@repo/search");
      if (pendingQueryRef.current !== value) return;
      const searchResults = search(items, value, MAX_RESULTS);
      setResults(searchResults);
      if (searchResults.length > 0 && !gridLoadedRef.current && !gridLoadingRef.current) {
        gridLoadingRef.current = true;
        try {
          const { CharacterGrid } = await import("./CharacterGrid");
          gridLoadedRef.current = true;
          setGridComponent(() => CharacterGrid);
        } finally {
          gridLoadingRef.current = false;
        }
      }
    } catch {
      if (pendingQueryRef.current === value) setResults([]);
    } finally {
      if (pendingQueryRef.current === value) setIsLoadingSearch(false);
    }
  }

  async function handleSearch(value: string) {
    setQuery(value);
    pendingQueryRef.current = value;

    if (!value.trim()) {
      setResults([]);
      setIsLoadingSearch(false);
      return;
    }

    const cached = getCachedSearchIndex();
    if (cached?.length) {
      await performSearch(value, cached);
      return;
    }

    const items = await ensureIndexLoaded();
    if (pendingQueryRef.current === value) {
      await performSearch(value, items);
    }
  }

  function resetQuery() {
    setQuery("");
    setResults([]);
    pendingQueryRef.current = "";
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape" && query) {
      resetQuery();
      setIsLoadingSearch(false);
    }
  }

  function handleClear() {
    resetQuery();
    inputRef.current?.focus();
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="search-input-wrapper relative flex items-center">
        {isLoadingIndex || isLoadingSearch ? (
          <Loader2 className="search-icon animate-spin text-muted-foreground" size={18} />
        ) : (
          <Search className="search-icon" size={18} />
        )}
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Search Emoji, Symbols..."
          value={query}
          onFocus={ensureIndexLoaded}
          onChange={(e) => handleSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={200}
          autoComplete="off"
          spellCheck={false}
          id="global-search"
          aria-label="Search characters"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear search"
            type="button"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {results.length > 0 && GridComponent && (
        <div className="mt-4 animate-fade-in">
          <p className="text-sm text-muted-foreground mb-3">
            {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
          <GridComponent items={results.map((r) => r.item)} />
        </div>
      )}

      {query && results.length === 0 && !isLoadingIndex && !isLoadingSearch && (
        <div className="mt-6 text-center animate-fade-in">
          <p className="text-muted-foreground text-sm">
            No results for &ldquo;{query}&rdquo;
          </p>
          <p className="text-muted-foreground/60 text-xs mt-1">
            Try searching for &ldquo;heart&rdquo;, &ldquo;star&rdquo;, &ldquo;arrow&rdquo;, or &ldquo;smile&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
