import Link from "next/link";

const LINKS = [
  { href: "/symbols/hearts", glyph: "♥", label: "Heart Symbols" },
  { href: "/symbols/stars", glyph: "★", label: "Star Symbols" },
  { href: "/symbols/arrows", glyph: "→", label: "Arrow Symbols" },
  { href: "/kaomoji", glyph: "ʕ•ᴥ•ʔ", label: "Kaomoji", isText: true },
  { href: "/symbols", glyph: "∑", label: "All Symbols" },
  { href: "/emoji", glyph: "😀", label: "All Emoji" },
];

/** Cross-links at the bottom of detail pages, spreading link equity across sections. */
export function ExploreMoreLinks() {
  return (
    <nav className="mt-10 pt-6 border-t border-border" aria-label="Explore more character categories">
      <h2 className="text-base font-semibold text-foreground mb-3">Explore More</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {LINKS.map(({ href, glyph, label, isText }) => (
          <Link key={href} href={href} className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border hover:border-primary/40 hover:bg-card-hover transition-all text-sm font-medium">
            <span className={isText ? "text-base" : "emoji-char text-lg"}>{glyph}</span> {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
