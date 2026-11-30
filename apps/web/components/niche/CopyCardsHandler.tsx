"use client";

import { useEffect } from "react";
import { copyWithFeedback } from "@/lib/copyActions";

/**
 * One delegated listener for a server-rendered card grid: any `[data-copy]` button inside the
 * container copies its text and flashes "Copied ✓". The cards themselves never hydrate.
 */
export function CopyCardsHandler({ containerId }: { containerId: string }) {
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element).closest<HTMLElement>("[data-copy]");
      if (!button || !container.contains(button)) return;
      const text = button.dataset.copy;
      if (text) void copyWithFeedback(text, { el: button });
    };

    container.addEventListener("click", onClick);
    return () => container.removeEventListener("click", onClick);
  }, [containerId]);

  return null;
}
