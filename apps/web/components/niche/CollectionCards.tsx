import Link from "next/link";
import { seoPagePath, type SeoPage } from "@/data/seo-pages";

/** Card grid linking to landing pages; used on hub pages. */
export function CollectionCards({ pages }: { pages: readonly SeoPage[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((page) => (
        <li key={page.slug}>
          <Link href={seoPagePath(page)} className="collection-card group">
            <span className="collection-card__glyph">{page.glyph}</span>
            <span className="min-w-0">
              <span className="block font-semibold transition-colors group-hover:text-accent-text">
                {page.navLabel}
              </span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">{page.intro}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Compact pill links grouped by hub; used on the homepage. */
export function CollectionPills({ pages }: { pages: readonly SeoPage[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {pages.map((page) => (
        <li key={page.slug}>
          <Link href={seoPagePath(page)} className="collection-pill">
            <span className="collection-pill__glyph" aria-hidden="true">
              {page.glyph}
            </span>
            {page.navLabel}
          </Link>
        </li>
      ))}
    </ul>
  );
}
