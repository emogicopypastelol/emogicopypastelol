"use client";

import { useEffect } from "react";
import { copyToClipboard } from "@/lib/clipboard";
import { addTrayItem } from "@/lib/storage";

const FEEDBACK_DURATION_MS = 900;

/**
 * Adds copy-on-click to a server-rendered StaticCharacterGrid through event delegation,
 * reading each button's data-* attributes, so the grid itself ships no JS.
 */
export function CopyHandler({ gridRef }: { gridRef: string }) {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const button = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-char]");
      const char = button?.dataset.char;
      if (!button || !char) return;

      copyToClipboard(char);
      addTrayItem({ character: char, id: button.dataset.id || char });

      button.querySelector(".copy-feedback")?.remove();
      const badge = document.createElement("span");
      badge.className = "copy-feedback";
      badge.textContent = "✓";
      button.appendChild(badge);
      setTimeout(() => badge.remove(), FEEDBACK_DURATION_MS);
    };

    // Image error events don't bubble, so listen in the capture phase on window.
    // If a Twemoji SVG fails to load, show the plain character instead.
    const handleImgError = (e: Event) => {
      const img = e.target as HTMLImageElement;
      if (img.tagName !== "IMG") return;
      if (!img.classList.contains("twemoji-emoji-img") && !img.classList.contains("flag-emoji-img")) return;

      const parent = img.parentElement;
      if (!parent) return;
      img.style.display = "none";

      const char = parent.getAttribute("data-char");
      if (!char || parent.querySelector(".twemoji-fallback")) return;

      const fallback = document.createElement("span");
      fallback.className = "twemoji-fallback";
      fallback.textContent = char;
      parent.appendChild(fallback);
    };

    const container = document.getElementById(gridRef);
    container?.addEventListener("click", handleClick);
    window.addEventListener("error", handleImgError, true);

    return () => {
      container?.removeEventListener("click", handleClick);
      window.removeEventListener("error", handleImgError, true);
    };
  }, [gridRef]);

  return null;
}
