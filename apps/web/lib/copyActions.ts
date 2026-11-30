import { copyToClipboard } from "@/lib/clipboard";
import type { TrayItem } from "@repo/types";
import { recordRecent } from "@/lib/storage";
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

const FLASH_MS = 1200;
const flashTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

/**
 * Marks a button as just-used for 1.2 s via `data-flash`; CSS draws the green border and the
 * "Copied ✓" label from the attribute, so server-rendered cards need no React state.
 */
export function flashButton(el: HTMLElement, label = "Copied ✓") {
  clearTimeout(flashTimers.get(el));
  el.setAttribute("data-flash", label);
  flashTimers.set(
    el,
    setTimeout(() => el.removeAttribute("data-flash"), FLASH_MS)
  );
}

/**
 * Copies text with the site's standard feedback: toast, optional "Recently copied" entry and a
 * short "Copied ✓" state on the clicked element.
 */
export async function copyWithFeedback(
  text: string,
  {
    el,
    toast = `Copied ${text}`,
    recent = true,
    id = text,
  }: { el?: HTMLElement | null; toast?: string; recent?: boolean; id?: string } = {}
): Promise<boolean> {
  const copied = await copyToClipboard(text);
  if (copied) {
    if (recent) recordRecent({ character: text, id });
    showToast(toast);
    if (el) flashButton(el);
  } else {
    showToast("Couldn't access the clipboard — select the text to copy it", "error");
  }
  return copied;
}

/** Copies a list of characters ("Recently copied") as one string, in order. */
export async function copyAll(items: TrayItem[]) {
  if (items.length === 0) return;
  if (await copyToClipboard(items.map((i) => i.character).join(""))) {
    showToast(items.length === 1 ? `Copied ${items[0]!.character}` : `Copied all ${items.length} emoji`);
  } else {
    showToast("Couldn't access the clipboard", "error");
  }
}

const PULSE_MS = 600;
const PULSE_KEYFRAMES: Keyframe[] = [
  { boxShadow: "0 0 0 0 rgba(16, 185, 129, 0.55), inset 0 0 0 2px #10b981" },
  { boxShadow: "0 0 0 8px rgba(16, 185, 129, 0), inset 0 0 0 2px transparent" },
];

/**
 * Shared click behaviour for every emoji grid: copy the character.
 * The tile gets a short ring pulse; nothing moves or resizes.
 */
export function activateCharacterButton(button: HTMLElement) {
  const character = button.dataset.char;
  if (!character) return;
  const id = button.dataset.id || character;

  copyCharacter(character, id);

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
