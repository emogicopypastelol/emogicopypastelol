/**
 * Primary site sections. One list feeds the header nav, the footer and the homepage
 * SiteNavigationElement schema, so labels stay identical everywhere Google sees them.
 */
export const PRIMARY_NAV = [
  { href: "/emoji", label: "Emoji" },
  { href: "/symbols", label: "Symbols" },
  { href: "/kaomoji", label: "Kaomoji" },
  { href: "/gaming-names", label: "Gaming Names" },
  { href: "/bio-symbols", label: "Bio Symbols" },
  { href: "/popular", label: "Popular" },
  { href: "/invisible-text", label: "Invisible Text", activePrefixes: ["/invisible-", "/whatsapp-blank-message"] },
] as const satisfies readonly { href: string; label: string; activePrefixes?: readonly string[] }[];

export function isNavActive(item: (typeof PRIMARY_NAV)[number], pathname: string): boolean {
  if (pathname === item.href || pathname.startsWith(item.href + "/")) return true;
  return "activePrefixes" in item && item.activePrefixes.some((prefix) => pathname.startsWith(prefix));
}

/** Pages laid out as a picker with their own sticky category bar (the homepage and CollectionPage). */
export const PICKER_PATHS: readonly string[] = ["/", "/symbols", "/kaomoji", "/gaming-names", "/bio-symbols", "/popular"];
