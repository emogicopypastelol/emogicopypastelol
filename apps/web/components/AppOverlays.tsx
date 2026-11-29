"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, X } from "lucide-react";
import type { TrayItem } from "@repo/types";
import { copyCombo, TOAST_EVENT, type ToastDetail } from "@/lib/copyActions";
import {
  clearCombo,
  COMBO_MODE_EVENT,
  COMBO_UPDATED_EVENT,
  getComboItems,
  isComboMode,
  onStorageEvent,
  removeComboItem,
  setComboMode,
} from "@/lib/storage";
import { EmojiGlyph } from "./EmojiGlyph";

const TOAST_MS = 1600;

/** Site-wide client UI: copy toast, combo bar and the Twemoji load-failure fallback. */
export function AppOverlays() {
  useTwemojiFallback();
  return (
    <>
      <ComboBar />
      <Toaster />
    </>
  );
}

function Toaster() {
  const [toast, setToast] = useState<(ToastDetail & { key: number }) | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = onStorageEvent<ToastDetail>(TOAST_EVENT, (detail) => {
      setToast({ ...detail, key: Date.now() });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), TOAST_MS);
    });
    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  // The live region stays mounted so screen readers announce each new message.
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div key={toast.key} className={toast.tone === "error" ? "toast toast--error" : "toast"}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

function ComboBar() {
  const [items, setItems] = useState<TrayItem[]>([]);
  const [comboMode, setMode] = useState(false);
  const queueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setItems(getComboItems());
    setMode(isComboMode());
    const offItems = onStorageEvent<TrayItem[]>(COMBO_UPDATED_EVENT, setItems);
    const offMode = onStorageEvent<boolean>(COMBO_MODE_EVENT, setMode);
    return () => {
      offItems();
      offMode();
    };
  }, []);

  const visible = items.length > 0 || comboMode;

  // Lets CSS reserve space at the bottom of the page and lift the toast above the bar.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-combo-open", visible);
  }, [visible]);

  useEffect(() => {
    queueRef.current?.scrollTo({ left: queueRef.current.scrollWidth, behavior: "smooth" });
  }, [items.length]);

  if (!visible) return null;

  return (
    <div className="combo-bar" role="region" aria-label="Combo">
      <div className="combo-bar__inner">
        <div ref={queueRef} className="combo-bar__items">
          {items.length === 0 ? (
            <span className="combo-bar__hint">Combo on: click emoji to collect them</span>
          ) : (
            items.map((item, index) => (
              <button
                key={`${item.id}-${index}`}
                type="button"
                className="combo-bar__item emoji-char"
                data-char={item.character}
                onClick={() => removeComboItem(index)}
                title={`Remove ${item.character}`}
                aria-label={`Remove ${item.character}`}
              >
                <EmojiGlyph character={item.character} name={item.character} />
              </button>
            ))
          )}
        </div>

        {items.length > 0 && (
          <button type="button" className="combo-bar__icon" onClick={clearCombo} aria-label="Clear combo" title="Clear">
            <X size={18} />
          </button>
        )}
        {comboMode && (
          <button type="button" className="combo-bar__done" onClick={() => setComboMode(false)}>
            Done
          </button>
        )}
        <button
          type="button"
          className="combo-bar__copy"
          disabled={items.length === 0}
          onClick={() => copyCombo(items)}
          aria-label={`Copy all ${items.length} emoji`}
          title="Copy everything in the tray"
        >
          <Copy size={17} aria-hidden="true" />
          Copy
          {items.length > 0 && <span className="combo-bar__count">{items.length}</span>}
        </button>
      </div>
    </div>
  );
}

/**
 * Image error events don't bubble, so one capture-phase listener on window covers every grid.
 * If a Twemoji SVG fails to load, show the native character instead.
 */
function useTwemojiFallback() {
  useEffect(() => {
    const onError = (e: Event) => {
      const img = e.target as HTMLImageElement;
      if (img.tagName !== "IMG") return;
      if (!img.classList.contains("twemoji-emoji-img") && !img.classList.contains("flag-emoji-img")) return;

      const tile = img.closest<HTMLElement>("[data-char]");
      img.style.display = "none";
      const char = tile?.dataset.char;
      if (!tile || !char || tile.querySelector(".twemoji-fallback")) return;

      const fallback = document.createElement("span");
      fallback.className = "twemoji-fallback";
      fallback.textContent = char;
      tile.appendChild(fallback);
    };

    window.addEventListener("error", onError, true);
    return () => window.removeEventListener("error", onError, true);
  }, []);
}
