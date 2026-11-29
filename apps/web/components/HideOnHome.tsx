"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** The homepage picker has its own category bar, so site-wide shortcuts are hidden there. */
export function HideOnHome({ children }: { children: ReactNode }) {
  return usePathname() === "/" ? null : children;
}
