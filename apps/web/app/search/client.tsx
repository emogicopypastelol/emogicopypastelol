"use client";

import { useSearchParams } from "next/navigation";
import { SearchBox } from "@/components/SearchBox";

/** Reads ?q= so /search?q=heart (the WebSite SearchAction target) opens with results. */
export function SearchPageClient() {
  const query = useSearchParams().get("q")?.slice(0, 200) ?? "";
  // key: a new ?q= while on the page starts a fresh search instead of keeping the old input.
  return <SearchBox key={query} autoFocus initialQuery={query} />;
}
