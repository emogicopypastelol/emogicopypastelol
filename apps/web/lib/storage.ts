import type { TrayItem } from "@repo/types";

const STORAGE_PREFIX = "copypaste:";
const MAX_TRAY_ITEMS = 200;

export const TRAY_UPDATED_EVENT = "copypaste:tray-updated";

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
    // Quota exceeded: the tray just won't persist.
  }
}

export function getTrayItems(): TrayItem[] {
  return getItem<TrayItem[]>("tray", []);
}

function setTrayItems(items: TrayItem[]): void {
  setItem("tray", items.slice(0, MAX_TRAY_ITEMS));
  window.dispatchEvent(new CustomEvent(TRAY_UPDATED_EVENT, { detail: items }));
}

export function addTrayItem(item: TrayItem): TrayItem[] {
  const updated = [...getTrayItems(), item].slice(0, MAX_TRAY_ITEMS);
  setTrayItems(updated);
  return updated;
}

export function removeTrayItem(index: number): TrayItem[] {
  const updated = getTrayItems().filter((_, i) => i !== index);
  setTrayItems(updated);
  return updated;
}

export function clearTray(): void {
  setTrayItems([]);
}
