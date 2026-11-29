import type { TrayItem } from "@repo/types";

const STORAGE_PREFIX = "copypaste:";
const MAX_COMBO_ITEMS = 200;
export const RECENT_LIMIT = 24;

export const COMBO_UPDATED_EVENT = "copypaste:combo-updated";
export const RECENT_UPDATED_EVENT = "copypaste:recent-updated";
export const COMBO_MODE_EVENT = "copypaste:combo-mode";
export const SKIN_TONE_EVENT = "copypaste:skin-tone";

let storageAvailable: boolean | null = null;

// localStorage can exist but throw on write (Safari private mode, quota exceeded), so probe it once.
function isAvailable(): boolean {
  if (storageAvailable !== null) return storageAvailable;
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return false;
  }
  try {
    const testKey = "__storage_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  return storageAvailable;
}

function getItem<T>(key: string, fallback: T): T {
  if (!isAvailable()) return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (!isAvailable()) return;
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // Quota exceeded: the value just won't persist.
  }
}

function emit<T>(event: string, detail: T) {
  window.dispatchEvent(new CustomEvent(event, { detail }));
}

/** Subscribes to one of the events above; returns the unsubscribe function. */
export function onStorageEvent<T>(event: string, handler: (detail: T) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<T>).detail);
  window.addEventListener(event, listener);
  return () => window.removeEventListener(event, listener);
}

// Combo: characters the user is collecting to copy together.

export function getComboItems(): TrayItem[] {
  return getItem<TrayItem[]>("combo", []);
}

function setComboItems(items: TrayItem[]): void {
  const capped = items.slice(0, MAX_COMBO_ITEMS);
  setItem("combo", capped);
  emit(COMBO_UPDATED_EVENT, capped);
}

export function addComboItem(item: TrayItem): void {
  setComboItems([...getComboItems(), item]);
}

export function removeComboItem(index: number): void {
  setComboItems(getComboItems().filter((_, i) => i !== index));
}

export function clearCombo(): void {
  setComboItems([]);
}

export function isComboMode(): boolean {
  return getItem("comboMode", false);
}

export function setComboMode(enabled: boolean): void {
  setItem("comboMode", enabled);
  emit(COMBO_MODE_EVENT, enabled);
}

// Recently copied, newest first.

export function getRecentItems(): TrayItem[] {
  const recent = getItem<TrayItem[] | null>("recent", null);
  if (recent) return recent;

  // Before the recent list existed, every click was appended to "tray". Seed recents from it once.
  const legacyTray = getItem<TrayItem[]>("tray", []);
  const seeded = dedupeByCharacter([...legacyTray].reverse()).slice(0, RECENT_LIMIT);
  setItem("recent", seeded);
  if (isAvailable()) localStorage.removeItem(STORAGE_PREFIX + "tray");
  return seeded;
}

export function recordRecent(item: TrayItem): void {
  const recent = dedupeByCharacter([item, ...getRecentItems()]).slice(0, RECENT_LIMIT);
  setItem("recent", recent);
  emit(RECENT_UPDATED_EVENT, recent);
}

export function clearRecent(): void {
  setItem("recent", []);
  emit(RECENT_UPDATED_EVENT, []);
}

function dedupeByCharacter(items: TrayItem[]): TrayItem[] {
  const seen = new Set<string>();
  return items.filter((item) => !seen.has(item.character) && seen.add(item.character));
}

// Skin tone: 0 = default yellow, 1–5 = Fitzpatrick light → dark.

export function getSkinTone(): number {
  return getItem("skinTone", 0);
}

export function setSkinTone(tone: number): void {
  setItem("skinTone", tone);
  emit(SKIN_TONE_EVENT, tone);
}
