"use client";

import { useEffect, useRef, useState } from "react";
import { applySkinTone, SKIN_TONES } from "@/lib/skinTone";
import { setSkinTone } from "@/lib/storage";

const SAMPLE = "✋";

/** One global skin tone for every emoji that supports it, instead of a menu on each tile. */
export function SkinTonePicker({ tone }: { tone: number }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="skin-tone">
      <button
        type="button"
        className="tool-button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        title={`Skin tone: ${SKIN_TONES[tone]?.label ?? "Default"}`}
      >
        <span className="emoji-char skin-tone__sample">{applySkinTone(SAMPLE, tone)}</span>
        <span className="sr-only">Skin tone</span>
      </button>

      {open && (
        <div className="skin-tone__menu" role="radiogroup" aria-label="Skin tone">
          {SKIN_TONES.map((option, index) => (
            <button
              key={option.label}
              type="button"
              role="radio"
              aria-checked={index === tone}
              className="skin-tone__option emoji-char"
              title={option.label}
              aria-label={option.label}
              onClick={() => {
                setSkinTone(index);
                setOpen(false);
              }}
            >
              {applySkinTone(SAMPLE, index)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
