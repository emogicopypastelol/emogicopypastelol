import { copyToClipboard } from "@/lib/clipboard";
import { addComboItem, isComboMode, recordRecent } from "@/lib/storage";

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

export function collectCharacter(character: string, id: string) {
  addComboItem({ character, id });
  showToast(`Added ${character} to combo`);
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

  // Web Animations restart cleanly on repeat clicks without forcing a synchronous page layout.
  if (typeof button.animate === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    button.animate(PULSE_KEYFRAMES, { duration: PULSE_MS, easing: "ease-out" });
  }
}
