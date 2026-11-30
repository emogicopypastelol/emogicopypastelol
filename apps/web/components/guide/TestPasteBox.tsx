"use client";

import { useId, useState } from "react";
import { charLength } from "@/data/seo-pages/unicode";

/**
 * Paste-and-check box under landing-page card grids and category grids, so visitors can confirm a
 * character came through intact, edit it, and copy it manually (Method 2 in each page's guide).
 */
export function TestPasteBox({ placeholder }: { placeholder: string }) {
  const id = useId();
  const [text, setText] = useState("");
  const length = charLength(text);

  return (
    <div className="niche-card niche-test-box">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={`${id}-test`} className="text-sm font-semibold">
          Test paste box
        </label>
        {text && (
          <button type="button" className="niche-link-btn" onClick={() => setText("")}>
            Clear
          </button>
        )}
      </div>
      <textarea
        id={`${id}-test`}
        rows={2}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="niche-input niche-input--composer mt-2"
        spellCheck={false}
      />
      <p className="mt-1.5 text-xs text-muted-foreground" aria-live="polite">
        {length} character{length === 1 ? "" : "s"}
      </p>
    </div>
  );
}
