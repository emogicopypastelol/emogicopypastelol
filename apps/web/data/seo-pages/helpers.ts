import type { CopyItem } from "./types";

/** A copyable item. */
export const item = (char: string, name: string, shortcuts?: readonly string[]): CopyItem =>
  shortcuts ? { char, name, shortcuts } : { char, name };

/** A left/right pair; in the builder it wraps the composer text. Copies both halves together. */
export const pair = (left: string, right: string, name: string): CopyItem => ({
  char: left + right,
  name,
  wrap: [left, right],
});
