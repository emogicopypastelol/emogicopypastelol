import { copyToClipboard } from "@/lib/clipboard";
import type { TrayItem } from "@repo/types";
import { addComboItem, getComboItems, isComboMode, recordRecent } from "@/lib/storage";
import { isOverlayTile, pulseTile } from "@/lib/tileHighlight";

export const TOAST_EVENT = "copypaste:toast";

export interface ToastDetail {
  message: string;
  tone?: "success" | "error";
}

export function showToast(message: string, tone: ToastDetail["tone"] = "success") {
  window.dispatchEvent(new CustomEvent<ToastDetail>(TOAST_EVENT, { detail: { message, tone } }));
}

/** Copies a character, remembers it in "Recently copied" and confirms with a toast. */
export async function copyCharacter(character: string, id: string) {
  if (await copyToClipboard(character)) {
    recordRecent({ character, id });
    showToast(`Copied ${character}`);
  } else {
    showToast("Couldn't access the clipboard — select the character to copy it", "error");
  }
}

/** Copies supporting text such as a shortcode or code point (not recorded as recent). */
export async function copyText(text: string) {
  if (await copyToClipboard(text)) showToast(`Copied ${text}`);
  else showToast("Couldn't access the clipboard", "error");
}

/** Copies a list of characters (the combo tray, "Recently copied") as one string, in order. */
export async function copyAll(items: TrayItem[]) {
  if (items.length === 0) return;
  if (await copyToClipboard(items.map((i) => i.character).join(""))) {
    showToast(items.length === 1 ? `Copied ${items[0]!.character}` : `Copied all ${items.length} emoji`);
  } else {
    showToast("Couldn't access the clipboard", "error");
  }
}

// Collecting doesn't touch the clipboard, so the toast points at the tray's Copy button.
export function collectCharacter(character: string, id: string) {
  addComboItem({ character, id });
  const count = getComboItems().length;
  showToast(`Added ${character} · ${count} in tray, tap Copy to copy all`);
}

const PULSE_MS = 600;
const PULSE_KEYFRAMES: Keyframe[] = [
  { boxShadow: "0 0 0 0 rgba(16, 185, 129, 0.55), inset 0 0 0 2px #10b981" },
  { boxShadow: "0 0 0 8px rgba(16, 185, 129, 0), inset 0 0 0 2px transparent" },
];

/**
 * Shared click behaviour for every emoji grid: copy, or collect into the combo when combo mode
 * is on or Shift is held. The tile gets a short ring pulse; nothing moves or resizes.
 */
export function activateCharacterButton(button: HTMLElement, { collect = false } = {}) {
  const character = button.dataset.char;
  if (!character) return;
  const id = button.dataset.id || character;

  if (collect || isComboMode()) collectCharacter(character, id);
  else copyCharacter(character, id);

  // Emoji tiles pulse on a shared overlay: repainting the tile itself re-rasters the glyphs
  // around it, which is very slow for color emoji fonts (see lib/tileHighlight).
  if (isOverlayTile(button)) {
    pulseTile(button);
    return;
  }

  // Web Animations restart cleanly on repeat clicks without forcing a synchronous page layout.
  if (typeof button.animate === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    button.animate(PULSE_KEYFRAMES, { duration: PULSE_MS, easing: "ease-out" });
  }
}
