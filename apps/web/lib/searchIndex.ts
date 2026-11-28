import type { CharacterItem } from "@repo/types";

async function fetchJsonIndex(url: string): Promise<CharacterItem[]> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to load ${url}: HTTP ${res.status}`);
  }
  return res.json();
}

/**
 * Fetches an index once and caches it for the lifetime of the page.
 * A failed request resolves to [] (so callers can degrade gracefully) and is retried on the next call.
 */
function createIndexLoader(url: string, label: string) {
  let cached: CharacterItem[] | null = null;
  let pending: Promise<CharacterItem[]> | null = null;

  return function load(): Promise<CharacterItem[]> {
    if (cached) return Promise.resolve(cached);
    pending ??= fetchJsonIndex(url)
      .then((data) => (cached = data))
      .catch((err) => {
        console.error(`Failed to load ${label} index:`, err);
        pending = null;
        return [];
      });
    return pending;
  };
}

/** Emoji only (~278 KB), so the homepage doesn't pull in symbols and kaomoji. */
export const loadEmojiIndex = createIndexLoader("/data/emoji-index.json", "emoji");
const loadSymbolsIndex = createIndexLoader("/data/symbols-index.json", "symbols");
const loadKaomojiIndex = createIndexLoader("/data/kaomoji-index.json", "kaomoji");

let cachedSearchIndex: CharacterItem[] | null = null;
let searchIndexPromise: Promise<CharacterItem[]> | null = null;

/**
 * Combines the per-type indexes (reusing emoji data the homepage may already have loaded),
 * falling back to the combined search-index.json if any of them fails.
 */
export function loadSearchIndex(): Promise<CharacterItem[]> {
  if (cachedSearchIndex) return Promise.resolve(cachedSearchIndex);

  searchIndexPromise ??= Promise.all([loadEmojiIndex(), loadSymbolsIndex(), loadKaomojiIndex()])
    .then(([emojis, syms, kaos]) => {
      // An empty list means that loader failed. Don't cache a partial index; use the combined file.
      if (emojis.length === 0 || syms.length === 0 || kaos.length === 0) {
        throw new Error("One or more modular search indexes are empty");
      }
      return (cachedSearchIndex = [...emojis, ...syms, ...kaos]);
    })
    .catch(async (err) => {
      console.warn("Modular search index fetch failed, falling back to combined search-index.json:", err);
      try {
        return (cachedSearchIndex = await fetchJsonIndex("/data/search-index.json"));
      } catch (fallbackErr) {
        console.error("Failed to load search index:", fallbackErr);
        searchIndexPromise = null;
        return [];
      }
    });
  return searchIndexPromise;
}

export function getCachedSearchIndex(): CharacterItem[] | null {
  return cachedSearchIndex;
}
