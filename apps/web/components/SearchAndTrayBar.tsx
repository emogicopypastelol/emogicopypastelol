"use client";

import { EmojiTray } from "@/components/EmojiTray";
import { SearchBox } from "@/components/SearchBox";

export function SearchAndTrayBar() {
  return (
    <>
      <SearchBox className="category-tool-search" />
      <EmojiTray className="mt-3 category-tool-tray" />
    </>
  );
}
