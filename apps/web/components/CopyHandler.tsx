"use client";

import { useEffect } from "react";
import { attachGridInteractions } from "@/lib/gridInteractions";

/** Adds copy / combo behaviour to a server-rendered grid without hydrating its tiles. */
export function CopyHandler({ gridRef }: { gridRef: string }) {
  useEffect(() => {
    const container = document.getElementById(gridRef);
    return container ? attachGridInteractions(container) : undefined;
  }, [gridRef]);

  return null;
}
