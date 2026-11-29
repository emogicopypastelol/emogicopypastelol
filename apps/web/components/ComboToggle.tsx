"use client";

import { useEffect, useState } from "react";
import { Layers } from "lucide-react";
import { COMBO_MODE_EVENT, isComboMode, onStorageEvent, setComboMode } from "@/lib/storage";

/** Switches clicks from "copy" to "collect into the combo bar". Shift-click does the same once. */
export function ComboToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(isComboMode());
    return onStorageEvent<boolean>(COMBO_MODE_EVENT, setEnabled);
  }, []);

  return (
    <button
      type="button"
      className="tool-button"
      aria-pressed={enabled}
      onClick={() => setComboMode(!enabled)}
      title="Combo: collect several emoji, then copy them together (or Shift-click / long-press)"
    >
      <Layers size={18} aria-hidden="true" />
      <span className="tool-button__label">Combo</span>
    </button>
  );
}
