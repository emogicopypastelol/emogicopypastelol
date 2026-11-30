"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { PICKER_PATHS } from "@/lib/navigation";

/** Picker pages have their own category bar, so site-wide shortcuts are hidden there. */
export function HideOnHome({ children }: { children: ReactNode }) {
  return PICKER_PATHS.includes(usePathname()) ? null : children;
}
