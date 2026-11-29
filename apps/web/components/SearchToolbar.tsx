"use client";

import { SearchBox } from "@/components/SearchBox";
import { ComboToggle } from "@/components/ComboToggle";

export function SearchToolbar() {
  return (
    <div className="search-toolbar">
      <SearchBox className="category-tool-search" />
      <ComboToggle />
    </div>
  );
}
