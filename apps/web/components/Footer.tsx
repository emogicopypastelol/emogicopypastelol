import Link from "next/link";

const FOOTER_SECTIONS = [
  {
    title: "Categories",
    links: [
      { href: "/emoji", label: "Emoji" },
      { href: "/symbols", label: "Symbols" },
      { href: "/kaomoji", label: "Kaomoji" },
    ],
  },
  {
    title: "Popular",
    links: [
      { href: "/symbols/hearts", label: "Heart Symbols" },
      { href: "/symbols/arrows", label: "Arrow Symbols" },
      { href: "/symbols/stars", label: "Star Symbols" },
    ],
  },
  {
    title: "Tools",
    links: [
      { href: "/symbols/math", label: "Math Symbols" },
      { href: "/symbols/currency", label: "Currency Symbols" },
      { href: "/symbols/greek", label: "Greek Letters" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About" },
      { href: "/info", label: "Site Directory" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card-hover">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-foreground mb-3">{section.title}</h3>
              <ul className="space-y-2 text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-foreground transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CopyPaste Unicode. All characters are part of the Unicode Standard.</p>
        </div>
      </div>
    </footer>
  );
}
