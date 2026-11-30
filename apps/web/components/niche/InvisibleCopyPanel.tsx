"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { InvisibleConfig } from "@/data/seo-pages/types";
import { charLength, codePoints, countBlanks } from "@/data/seo-pages/unicode";
import { copyWithFeedback } from "@/lib/copyActions";
import { cn } from "@/lib/utils";

const CUSTOM = -1;
const MAX_REPEAT = 100;
const PREVIEW_MAX = 12;
const ZERO_WIDTH = /^[​-‍⁠﻿]$/;

const clampCount = (n: number) => Math.min(MAX_REPEAT, Math.max(1, Math.round(n) || 1));

/**
 * 1-click copy cards for blank characters, a shared size picker and a test box where visitors
 * paste the result to confirm it copied before they leave for the game or app.
 */
export function InvisibleCopyPanel({ config }: { config: InvisibleConfig }) {
  const id = useId();
  const [sizeIndex, setSizeIndex] = useState(0);
  const [customCount, setCustomCount] = useState(10);
  const [testText, setTestText] = useState("");

  const count = sizeIndex === CUSTOM ? customCount : config.sizes[sizeIndex]!.count;
  const joiner = config.joiner ?? "";
  const blanksInTest = countBlanks(testText);
  const lengthOfTest = charLength(testText);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span id={`${id}-size`} className="mr-1 text-sm font-medium text-muted-foreground">
          Size
        </span>
        <div role="group" aria-labelledby={`${id}-size`} className="niche-segmented">
          {config.sizes.map((size, index) => (
            <button
              key={size.label}
              type="button"
              aria-pressed={sizeIndex === index}
              onClick={() => setSizeIndex(index)}
            >
              {size.label}
              <span className="niche-segmented__hint">×{size.count}</span>
            </button>
          ))}
          <button type="button" aria-pressed={sizeIndex === CUSTOM} onClick={() => setSizeIndex(CUSTOM)}>
            Custom
          </button>
        </div>

        {sizeIndex === CUSTOM && (
          <div className="niche-stepper">
            <button
              type="button"
              aria-label="Fewer characters"
              onClick={() => setCustomCount((n) => clampCount(n - 1))}
              disabled={customCount <= 1}
            >
              <Minus size={16} />
            </button>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_REPEAT}
              value={customCount}
              onChange={(e) => setCustomCount(clampCount(e.target.valueAsNumber))}
              aria-label="Number of characters"
            />
            <button
              type="button"
              aria-label="More characters"
              onClick={() => setCustomCount((n) => clampCount(n + 1))}
              disabled={customCount >= MAX_REPEAT}
            >
              <Plus size={16} />
            </button>
          </div>
        )}
      </div>

      <div className={cn("grid gap-3", config.options.length > 1 && "sm:grid-cols-2")}>
        {config.options.map((option) => {
          const code = codePoints(option.char);
          const text = Array.from({ length: count }, () => option.char).join(joiner);
          const preview = option.char.repeat(Math.min(count, PREVIEW_MAX));
          return (
            <div
              key={option.char}
              className={cn("invisible-card", option.recommended && "invisible-card--recommended")}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold">{option.name}</h2>
                  {option.recommended && <span className="niche-badge niche-badge--accent">Recommended</span>}
                </div>
                <span className="niche-badge font-mono">{code}</span>
              </div>

              <div className="invisible-preview" aria-hidden="true">
                <span>[</span>
                {ZERO_WIDTH.test(option.char) ? (
                  <span className="invisible-preview__zero">zero width</span>
                ) : (
                  <span className="invisible-preview__fill">
                    {preview}
                    {count > PREVIEW_MAX && "…"}
                  </span>
                )}
                <span>]</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {count} × {code}
                {joiner === "\n" && count > 1 ? ", one per line" : ""}
              </p>
              <p className="text-sm text-muted-foreground">{option.note}</p>

              <button
                type="button"
                className="copy-flash niche-copy-btn mt-auto"
                onClick={(e) =>
                  copyWithFeedback(text, {
                    el: e.currentTarget,
                    recent: false,
                    toast: `Copied ${count} × ${option.name} (${code})`,
                  })
                }
              >
                Copy {option.name}
              </button>
            </div>
          );
        })}
      </div>

      <div className="niche-card">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={`${id}-test`} className="text-sm font-semibold">
            Test paste box
          </label>
          {testText && (
            <button type="button" className="niche-link-btn" onClick={() => setTestText("")}>
              Clear
            </button>
          )}
        </div>
        <textarea
          id={`${id}-test`}
          rows={2}
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
          placeholder="Paste here to check the invisible character copied…"
          className="niche-input mt-2"
          spellCheck={false}
        />
        <p className="mt-1.5 text-xs text-muted-foreground" aria-live="polite">
          {lengthOfTest} character{lengthOfTest === 1 ? "" : "s"} · {blanksInTest} invisible
          {lengthOfTest > 0 && blanksInTest === lengthOfTest && (
            <span className="ml-1 font-semibold text-accent-text">✓ Blank text works, ready to paste</span>
          )}
        </p>
      </div>
    </div>
  );
}
