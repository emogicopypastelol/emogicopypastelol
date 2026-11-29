import type { CharacterItem, SearchResult } from "@repo/types";
import { normalize, tokenize } from "./normalize";

/** Bails out with maxDistance + 1 as soon as the distance is known to exceed maxDistance. */
function levenshtein(a: string, b: string, maxDistance = 2): number {
  if (Math.abs(a.length - b.length) > maxDistance) return maxDistance + 1;

  const matrix: number[][] = [];

  for (let i = 0; i <= a.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= b.length; j++) {
    matrix[0]![j] = j;
  }

  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i]![j] = Math.min(
        matrix[i - 1]![j]! + 1,
        matrix[i]![j - 1]! + 1,
        matrix[i - 1]![j - 1]! + cost
      );
      rowMin = Math.min(rowMin, matrix[i]![j]!);
    }
    if (rowMin > maxDistance) return maxDistance + 1;
  }

  return matrix[a.length]![b.length]!;
}

/**
 * Ranking priority:
 * 1. Exact name match (1000)
 * 2. Exact alias match (900)
 * 3. Every query word is a whole word of the name or keywords (850) — "lol" → 😂, "heart" → ❤️
 * 4. Name starts with the query (800+)
 * 5. Every query word starts a word of the name (750+)
 * 6. Some query words start a keyword (600–700)
 * 7. Category match (400)
 * 8. Fuzzy (typo) match on a name word (100–200)
 */
interface IndexedText {
  name: string;
  nameTokens: string[];
  keywordTokens: string[];
  words: Set<string>;
  category: string;
}

// Normalizing ~2k names and ~15k keywords on every keystroke is noticeable on slow phones.
const indexedText = new WeakMap<CharacterItem, IndexedText>();

function getIndexedText(item: CharacterItem): IndexedText {
  let text = indexedText.get(item);
  if (!text) {
    const nameTokens = tokenize(item.name);
    const keywordTokens = item.keywords.flatMap(tokenize);
    text = {
      name: normalize(item.name),
      nameTokens,
      keywordTokens,
      words: new Set([...nameTokens, ...keywordTokens]),
      category: normalize(item.category.replace(/-/g, " ")),
    };
    indexedText.set(item, text);
  }
  return text;
}

function scoreItem(
  item: CharacterItem,
  normalizedQuery: string,
  queryTokens: string[]
): { score: number; matchType: SearchResult["matchType"] } | null {
  const { name: normalizedName, nameTokens, keywordTokens, words, category } = getIndexedText(item);

  if (normalizedName === normalizedQuery) {
    return { score: 1000, matchType: "exact" };
  }

  if (item.aliases?.some((alias) => normalize(alias) === normalizedQuery)) {
    return { score: 900, matchType: "exact" };
  }

  if (queryTokens.every((qt) => words.has(qt))) {
    return { score: 850, matchType: "keyword" };
  }

  if (normalizedName.startsWith(normalizedQuery)) {
    return { score: 800 + (normalizedQuery.length / normalizedName.length) * 50, matchType: "prefix" };
  }

  if (queryTokens.every((qt) => nameTokens.some((nt) => nt.startsWith(qt)))) {
    return { score: 750 + (queryTokens.length / nameTokens.length) * 50, matchType: "prefix" };
  }

  const keywordMatches = queryTokens.filter((qt) => keywordTokens.some((kw) => kw.startsWith(qt))).length;
  if (keywordMatches > 0) {
    return { score: 600 + (keywordMatches / queryTokens.length) * 100, matchType: "keyword" };
  }

  if (queryTokens.some((qt) => category.includes(qt))) {
    return { score: 400, matchType: "category" };
  }

  for (const qt of queryTokens) {
    if (qt.length < 3) continue;
    for (const nt of nameTokens) {
      const dist = levenshtein(qt, nt);
      if (dist <= 2) {
        return { score: 200 - dist * 50, matchType: "fuzzy" };
      }
    }
  }

  return null;
}

// The emoji and symbol datasets overlap (♥ vs ♥️), so compare without the emoji variation selector.
const dedupeKey = (character: string) => character.replace(/\uFE0F/g, "");

export function search(
  items: CharacterItem[],
  query: string,
  limit = 50
): SearchResult[] {
  const trimmedQuery = query.trim();
  // Very long queries are almost certainly abuse, and scoring them is expensive.
  if (!trimmedQuery || trimmedQuery.length > 200) return [];

  const queryTokens = tokenize(trimmedQuery);
  if (queryTokens.length === 0) return [];
  const normalizedQuery = normalize(trimmedQuery);

  const results: SearchResult[] = [];
  for (const item of items) {
    const match = scoreItem(item, normalizedQuery, queryTokens);
    if (match) results.push({ item, ...match });
  }

  // Typo matches are only useful when nothing matched for real; otherwise they're noise.
  const exactish = results.filter((r) => r.matchType !== "fuzzy");
  const ranked = (exactish.length > 0 ? exactish : results)
    // Array#sort is stable, so ties keep dataset order, which puts common emoji first.
    .sort((a, b) => b.score - a.score);

  const seen = new Set<string>();
  return ranked
    .filter((r) => {
      const key = dedupeKey(r.item.character);
      return !seen.has(key) && seen.add(key);
    })
    .slice(0, limit);
}
