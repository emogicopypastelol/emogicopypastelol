"use client";

import { useId, useRef, useState, type MouseEvent } from "react";
import type { CopyGroup, CopyItem } from "@/data/seo-pages/types";
import { charLength } from "@/data/seo-pages/unicode";
import { copyWithFeedback, flashButton, showToast } from "@/lib/copyActions";
import { cn } from "@/lib/utils";

type Mode = "copy" | "add";
const ALL = "All";

/**
 * Name/bio composer above a filterable symbol grid. In Copy mode a tap copies the symbol; in Add
 * mode it is inserted at the cursor, and bracket/wing pairs wrap the selection or the whole text.
 */
export function SymbolBuilder({ groups, placeholder }: { groups: readonly CopyGroup[]; placeholder: string }) {
  const id = useId();
  const [mode, setMode] = useState<Mode>("copy");
  const [text, setText] = useState("");
  const [filter, setFilter] = useState(ALL);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Last known selection, so tapping a tile (which blurs the textarea) still inserts at the cursor.
  const selectionRef = useRef<{ start: number; end: number } | null>(null);

  const visibleGroups = filter === ALL ? groups : groups.filter((g) => g.label === filter);
  const length = charLength(text);

  function rememberSelection() {
    const el = inputRef.current;
    if (el) selectionRef.current = { start: el.selectionStart, end: el.selectionEnd };
  }

  function insert(item: CopyItem) {
    const sel = selectionRef.current ?? { start: text.length, end: text.length };
    const start = Math.min(sel.start, text.length);
    const end = Math.min(sel.end, text.length);
    let next: string;
    let caret: number;

    if (item.wrap) {
      const [left, right] = item.wrap;
      if (start !== end) {
        next = text.slice(0, start) + left + text.slice(start, end) + right + text.slice(end);
        caret = end + left.length + right.length;
      } else {
        next = left + text + right;
        caret = next.length;
      }
    } else {
      next = text.slice(0, start) + item.char + text.slice(end);
      caret = start + item.char.length;
    }

    setText(next);
    selectionRef.current = { start: caret, end: caret };
  }

  function onTileClick(item: CopyItem, event: MouseEvent<HTMLButtonElement>) {
    if (mode === "copy") {
      void copyWithFeedback(item.char, { el: event.currentTarget });
      return;
    }
    insert(item);
    flashButton(event.currentTarget, item.wrap ? "Wrapped ✓" : "Added ✓");
  }

  return (
    <div className="space-y-4">
      <div className="niche-card niche-composer">
        <label htmlFor={`${id}-composer`} className="text-sm font-semibold">
          Name &amp; bio composer
        </label>
        <textarea
          id={`${id}-composer`}
          ref={inputRef}
          rows={2}
          value={text}
          placeholder={placeholder}
          onChange={(e) => {
            setText(e.target.value);
            selectionRef.current = { start: e.target.selectionStart, end: e.target.selectionEnd };
          }}
          onSelect={rememberSelection}
          onFocus={() => setMode("add")}
          className="niche-input niche-input--composer mt-2"
          spellCheck={false}
        />
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <div role="group" aria-label="What a tap on a symbol does" className="niche-segmented">
            <button type="button" aria-pressed={mode === "copy"} onClick={() => setMode("copy")}>
              Tap to copy
            </button>
            <button type="button" aria-pressed={mode === "add"} onClick={() => setMode("add")}>
              Tap to add
            </button>
          </div>
          <span className="text-xs text-muted-foreground" aria-live="polite">
            {length} character{length === 1 ? "" : "s"}
          </span>
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              className="niche-secondary-btn"
              disabled={!text}
              onClick={() => {
                setText("");
                selectionRef.current = null;
              }}
            >
              Clear
            </button>
            <button
              type="button"
              className="copy-flash niche-copy-btn niche-copy-btn--inline"
              onClick={(e) => {
                if (!text) {
                  showToast("Type a name or add symbols first");
                  inputRef.current?.focus();
                  return;
                }
                void copyWithFeedback(text, { el: e.currentTarget, recent: false, toast: "Copied your text" });
              }}
            >
              Copy All
            </button>
          </div>
        </div>
      </div>

      <div className="niche-pills" role="group" aria-label="Filter symbols">
        {[ALL, ...groups.map((g) => g.label)].map((label) => (
          <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {visibleGroups.map((group) => (
          <section key={group.label} aria-label={group.label}>
            <h2 className="niche-group-label">{group.label}</h2>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <button
                  key={item.char}
                  type="button"
                  className={cn("copy-flash builder-tile", item.wrap && "builder-tile--pair")}
                  onClick={(e) => onTileClick(item, e)}
                  title={item.wrap ? `${item.name} (wraps your text in Add mode)` : item.name}
                  aria-label={`${mode === "copy" ? "Copy" : item.wrap ? "Wrap with" : "Add"} ${item.name}`}
                >
                  {item.wrap ? (
                    <>
                      <span>{item.wrap[0].trim()}</span>
                      <span className="builder-tile__gap" aria-hidden="true">
                        ···
                      </span>
                      <span>{item.wrap[1].trim()}</span>
                    </>
                  ) : (
                    item.char
                  )}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
