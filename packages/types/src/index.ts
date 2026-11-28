export type CharacterType = "emoji" | "symbol" | "kaomoji";

export interface CharacterItem {
  /** e.g. "grinning-face" */
  id: string;
  character: string;
  /** e.g. "Grinning Face" */
  name: string;
  slug: string;
  type?: CharacterType;
  /** Category slug, e.g. "smileys-emotion" */
  category: string;
  subcategory?: string;
  keywords: string[];
  /** e.g. ["U+1F600"] */
  unicode?: string[];
  version?: string;
  aliases?: string[];
  relatedIds?: string[];
  skinToneSupport?: boolean;
  htmlEntity?: string;
}

export interface Category {
  slug: string;
  name: string;
  type: CharacterType;
  icon?: string;
  /** Used in page copy and meta descriptions. */
  description?: string;
  count?: number;
}

export interface SearchResult {
  item: CharacterItem;
  score: number;
  matchType: "exact" | "prefix" | "keyword" | "category" | "fuzzy";
}

/** An entry in the copy tray, persisted to localStorage. */
export interface TrayItem {
  character: string;
  id: string;
}
