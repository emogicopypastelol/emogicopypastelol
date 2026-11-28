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
 * 1. Exact name match (score: 1000)
 * 2. Exact alias match (score: 900)
 * 3. Prefix match on name (score: 800)
 * 4. Keyword match (score: 600)
 * 5. Category match (score: 400)
 * 6. Fuzzy match (score: 200)
 */
function scoreItem(
  item: CharacterItem,
  query: string,
  queryTokens: string[]
): { score: number; matchType: SearchResult["matchType"] } | null {
  const normalizedName = normalize(item.name);
  const normalizedQuery = normalize(query);

  if (normalizedName === normalizedQuery) {
    return { score: 1000, matchType: "exact" };
  }

  if (item.aliases) {
    for (const alias of item.aliases) {
      if (normalize(alias) === normalizedQuery) {
        return { score: 900, matchType: "exact" };
      }
    }
  }

  if (normalizedName.startsWith(normalizedQuery)) {
    return { score: 800 + (normalizedQuery.length / normalizedName.length) * 50, matchType: "prefix" };
  }

  // Every query word is a prefix of some word in the name.
  const nameTokens = tokenize(item.name);
  let prefixMatches = 0;
  for (const qt of queryTokens) {
    for (const nt of nameTokens) {
      if (nt.startsWith(qt)) {
        prefixMatches++;
        break;
      }
    }
  }
  if (prefixMatches === queryTokens.length) {
    return {
      score: 750 + (prefixMatches / nameTokens.length) * 50,
      matchType: "prefix",
    };
  }

  const normalizedKeywords = item.keywords.map(normalize);
  let keywordMatches = 0;
  for (const qt of queryTokens) {
    for (const kw of normalizedKeywords) {
      if (kw === qt || kw.startsWith(qt)) {
        keywordMatches++;
        break;
      }
    }
  }
  if (keywordMatches > 0) {
    return { score: 600 + (keywordMatches / queryTokens.length) * 100, matchType: "keyword" };
  }

  const normalizedCategory = normalize(item.category.replace(/-/g, " "));
  for (const qt of queryTokens) {
    if (normalizedCategory.includes(qt)) {
      return { score: 400, matchType: "category" };
    }
  }

  for (const qt of queryTokens) {
    if (qt.length < 3) continue;
    for (const nt of nameTokens) {
      const dist = levenshtein(qt, nt);
      if (dist <= 2) {
        return {
          score: 200 - dist * 50,
          matchType: "fuzzy",
        };
      }
    }
  }

  return null;
}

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

  const results: SearchResult[] = [];

  for (const item of items) {
    const match = scoreItem(item, trimmedQuery, queryTokens);
    if (match) results.push({ item, ...match });
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.name.localeCompare(b.item.name);
  });

  return results.slice(0, limit);
}
