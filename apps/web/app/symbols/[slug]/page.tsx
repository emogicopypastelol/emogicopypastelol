import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { symbols, symbolCategories } from "@repo/data";
import { StaticCharacterGrid } from "@/components/StaticCharacterGrid";
import { SearchToolbar } from "@/components/SearchToolbar";
import { AdSlot } from "@/components/AdSlot";
import { ExploreMoreLinks } from "@/components/ExploreMoreLinks";
import { SymbolDetailClient } from "./client";
import { SITE_URL, pageMetadata } from "@/lib/site";
import { getSeoPage, getSeoPagesByHub, seoPagePath } from "@/data/seo-pages";
import { NichePage } from "@/components/niche/NichePage";
import { getSymbolCategoryGuide } from "@/data/category-guides";
import { PageGuideSection, faqJsonLd } from "@/components/guide/PageGuideSection";
import { TestPasteBox } from "@/components/guide/TestPasteBox";

const TITLE_PREVIEW_COUNT = 3;

// Categories, individual symbols and landing pages (data/seo-pages) share the /symbols/[slug] route.
export async function generateStaticParams() {
  const categoryParams = symbolCategories.map((cat) => ({ slug: cat.slug }));
  const symbolParams = symbols.map((s) => ({ slug: s.slug }));
  const landingParams = getSeoPagesByHub("symbols").map((page) => ({ slug: page.slug }));

  const categorySlugs = new Set(symbolCategories.map((c) => c.slug));
  for (const sym of symbols) {
    if (categorySlugs.has(sym.slug)) {
      throw new Error(
        `[Routing Invariant] Symbol slug "${sym.slug}" collides with category slug "${sym.slug}". Fix the symbol slug.`
      );
    }
  }
  const symbolSlugs = new Set(symbols.map((s) => s.slug));
  for (const { slug } of landingParams) {
    if (categorySlugs.has(slug) || symbolSlugs.has(slug)) {
      throw new Error(
        `[Routing Invariant] Landing page slug "${slug}" collides with a symbol or category slug. Rename it in data/seo-pages.`
      );
    }
  }

  return [...categoryParams, ...symbolParams, ...landingParams];
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const landing = getSeoPage("symbols", slug);
  if (landing) {
    return pageMetadata({
      title: landing.title,
      absoluteTitle: true,
      description: landing.description,
      path: seoPagePath(landing),
    });
  }

  const category = symbolCategories.find((c) => c.slug === slug);
  if (category) {
    const categorySymbols = symbols.filter((s) => s.category === slug);
    // Google shows ~60 title characters; three symbols are enough to signal the category.
    const preview = categorySymbols
      .slice(0, TITLE_PREVIEW_COUNT)
      .map((s) => s.character)
      .join(" ");

    return pageMetadata({
      title: `${category.name} ${preview} — Copy and Paste`,
      description: `${category.description}. Browse and copy all ${categorySymbols.length} ${category.name.toLowerCase()}. One click to copy to clipboard.`,
      path: `/symbols/${slug}`,
    });
  }

  const symbol = symbols.find((s) => s.slug === slug);
  if (!symbol) return {};

  const unicodeList = symbol.unicode?.join(", ");
  const categoryName = symbolCategories.find((c) => c.slug === symbol.category)?.name ?? symbol.category;
  return pageMetadata({
    title: `${symbol.character} ${symbol.name} Symbol — Copy & Paste`,
    description: `Copy and paste the ${symbol.name} symbol (${symbol.character}).${unicodeList ? ` Unicode: ${unicodeList}.` : ""} Category: ${categoryName}. Works on all devices and platforms.`,
    path: `/symbols/${slug}`,
  });
}

export default async function SymbolCategoryOrDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const landing = getSeoPage("symbols", slug);
  if (landing) return <NichePage page={landing} />;

  const category = symbolCategories.find((c) => c.slug === slug);
  if (category) {
    const categorySymbols = symbols.filter((s) => s.category === slug);
    const relatedCategories = symbolCategories.filter((c) => c.slug !== slug).slice(0, 4);
    const guide = getSymbolCategoryGuide(slug);
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Symbols", item: `${SITE_URL}/symbols` },
            { "@type": "ListItem", position: 3, name: category.name },
          ],
        },
        {
          "@type": "ItemList",
          name: `${category.name} Symbols`,
          numberOfItems: categorySymbols.length,
          itemListElement: categorySymbols.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: `${SITE_URL}/symbols/${item.slug}`,
          })),
        },
        ...(guide ? [faqJsonLd(guide)] : []),
      ],
    };

    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SearchToolbar />

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-muted-foreground mt-5 mb-6"
        >
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link href="/symbols" className="hover:text-foreground transition-colors">
            Symbols
          </Link>
          <ChevronRight size={12} />
          <span className="text-foreground font-medium">{category.name}</span>
        </nav>

        <div className="flex items-center gap-3.5 mb-2">
          <h1 className="text-2xl sm:text-3xl font-bold">{category.name}</h1>
        </div>
        <p className="text-muted-foreground mb-6">
          {category.description}. Click any symbol to copy it instantly. {categorySymbols.length} symbols available.
        </p>
        {!guide && (
          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
            These {category.name.toLowerCase()} symbols are useful in usernames, headings, messages, documents, and code comments. They are Unicode characters, so you can copy them once and paste them across compatible apps and platforms.
          </p>
        )}

        <StaticCharacterGrid
          items={categorySymbols}
          gridId={`symbols-${category.slug}-grid`}
        />
        {guide && <TestPasteBox placeholder="Paste a symbol here to preview it in your font, or type text around it…" />}

        {/* Generous gap between the copyable grid and anything below, so a future ad can't catch stray taps. */}
        <AdSlot type="banner" className="mt-14" />

        {guide && (
          <div className="mt-14">
            <PageGuideSection slug={`symbols-${category.slug}`} guide={guide} />
          </div>
        )}

        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-4">Related Symbol Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {relatedCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/symbols/${cat.slug}`}
                className="flex items-center gap-2.5 p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-card-hover transition-all group"
              >
                <span className="text-sm font-medium group-hover:text-primary transition-colors truncate">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-4">All {category.name} Unicode Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4">Symbol</th>
                  <th className="text-left py-2 pr-4">Name</th>
                  <th className="text-left py-2 pr-4">Unicode</th>
                </tr>
              </thead>
              <tbody>
                {categorySymbols.map((item) => (
                  <tr key={item.id} className="border-b border-border/50 hover:bg-muted/40 transition-colors">
                    <td className="py-2 pr-4 text-2xl emoji-char font-normal">
                      <Link href={`/symbols/${item.slug}`} className="hover:text-primary transition-colors" title={`${item.name} — view details`}>
                        {item.character}
                      </Link>
                    </td>
                    <td className="py-2 pr-4 font-medium">
                      <Link href={`/symbols/${item.slug}`} className="hover:text-primary transition-colors">
                        {item.name}
                      </Link>
                    </td>
                    <td className="py-2 pr-4 text-muted-foreground font-mono text-xs">
                      {item.unicode?.join(" ") ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  const symbol = symbols.find((s) => s.slug === slug);
  if (!symbol) notFound();

  const symbolCategory = symbolCategories.find((c) => c.slug === symbol.category);
  const categoryName = symbolCategory?.name ?? symbol.category.replace(/-/g, " ");

  const related = symbols
    .filter((s) => s.category === symbol.category && s.slug !== symbol.slug)
    .slice(0, 30);

  const unicodeStr = symbol.unicode?.join(" ") ?? "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Symbols", item: `${SITE_URL}/symbols` },
          {
            "@type": "ListItem",
            position: 3,
            name: categoryName,
            item: `${SITE_URL}/symbols/${symbol.category}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: symbol.name,
          },
        ],
      },
      {
        "@type": "DefinedTerm",
        name: `${symbol.character} ${symbol.name}`,
        description: `The ${symbol.name} symbol (${symbol.character}) is a Unicode text character categorized under ${categoryName}.`,
        termCode: unicodeStr,
        url: `${SITE_URL}/symbols/${symbol.slug}`,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Unicode Standard",
        },
      },
    ],
  };

  return (
    <div className="content-shell mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6"
      >
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link href="/symbols" className="hover:text-foreground transition-colors">
          Symbols
        </Link>
        <ChevronRight size={12} />
        <Link
          href={`/symbols/${symbol.category}`}
          className="hover:text-foreground transition-colors capitalize"
        >
          {categoryName}
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground font-medium">{symbol.name}</span>
      </nav>

      <SymbolDetailClient symbol={symbol} />

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-3">Related {categoryName}</h2>
          <StaticCharacterGrid items={related} gridId="related-symbols-grid" />
        </section>
      )}

      <AdSlot type="banner" className="mt-10" />

      <section className="mt-10 text-sm text-muted-foreground leading-relaxed space-y-3">
        <h2 className="text-base font-semibold text-foreground">
          About the {symbol.name} ({symbol.character}) Symbol
        </h2>
        <p>
          The <strong>{symbol.name}</strong> ({symbol.character}) is a Unicode text symbol
          {unicodeStr ? ` with code point ${unicodeStr}` : ""}, classified under{" "}
          {categoryName}. Unlike emoji, this is a plain text character that renders consistently
          in any font and at any size across all operating systems, browsers, and apps.
        </p>
        <p>
          To copy this symbol, click the green &ldquo;Copy Symbol&rdquo; button above or click
          directly on the character. You can then paste it anywhere — usernames, social media
          bios, documents, code comments, or any plain-text field.
        </p>
        {symbol.htmlEntity && (
          <p>
            In HTML, you can also use the entity <code>{symbol.htmlEntity}</code> to render
            this character.
          </p>
        )}
      </section>

      <ExploreMoreLinks />
    </div>
  );
}
