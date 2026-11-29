"use client";

import { useEffect, useState } from "react";
import { TOAST_EVENT, type ToastDetail } from "@/lib/copyActions";
import { onStorageEvent } from "@/lib/storage";

const TOAST_MS = 1600;

/** Site-wide client UI: copy toast and the Twemoji load-failure fallback. */
export function AppOverlays() {
  useTwemojiFallback();
  return (
    <>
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
