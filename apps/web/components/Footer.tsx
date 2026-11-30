import Link from "next/link";
import { getSeoPageBySlug, seoPagePath } from "@/data/seo-pages";
import { PRIMARY_NAV } from "@/lib/navigation";

interface FooterLink {
  href: string;
  label: string;
}

/** Landing-page links use the page's navLabel, so the anchor text matches its breadcrumb. */
const landing = (...slugs: string[]): FooterLink[] =>
  slugs.map((slug) => {
    const page = getSeoPageBySlug(slug);
    return { href: seoPagePath(page), label: page.navLabel };
  });

const FOOTER_SECTIONS: { title: string; links: FooterLink[] }[] = [
  { title: "Categories", links: PRIMARY_NAV.map(({ href, label }) => ({ href, label })) },
  {
    title: "Gaming Names",
    links: landing(
      "invisible-space-free-fire",
      "invisible-space-bgmi",
      "gaming-clan-name",
      "crown-king-vip",
      "wing-symbols",
      "gun-weapon-symbols"
    ),
  },
  {
    title: "Bio Symbols",
    links: landing(
      "aesthetic-instagram-bio",
      "attitude-bio-boys",
      "cute-instagram-bio-girls",
      "divider-lines",
      "invisible-character-instagram",
      "blue-tick-checkmark"
    ),
  },
  {
    title: "Kaomoji",
    links: landing("shrug", "table-flip", "lenny-face", "bear-cat", "crying-sad"),
  },
  {
    title: "Popular",
    links: [
      { href: "/symbols/hearts", label: "Heart Symbols" },
      { href: "/symbols/stars", label: "Star Symbols" },
      { href: "/symbols/arrows", label: "Arrow Symbols" },
      ...landing("religious-symbols", "rupee-currency-symbols", "whatsapp-blank-message"),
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
      <nav aria-label="Footer" className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 lg:grid-cols-6">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="mb-3 text-sm font-semibold text-foreground">{section.title}</h2>
              <ul className="space-y-1 text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CopyPaste Unicode. All characters are part of the Unicode Standard.</p>
        </div>
      </nav>
    </footer>
  );
}
