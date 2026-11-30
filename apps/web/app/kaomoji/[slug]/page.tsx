import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { kaomoji, kaomojiCategories } from "@repo/data";
import { StaticCharacterGrid } from "@/components/StaticCharacterGrid";
import { SearchToolbar } from "@/components/SearchToolbar";
import { AdSlot } from "@/components/AdSlot";
import { SITE_URL, pageMetadata } from "@/lib/site";
import { getSeoPage, getSeoPagesByHub, seoPagePath } from "@/data/seo-pages";
import { NichePage } from "@/components/niche/NichePage";
import { getKaomojiCategoryGuide } from "@/data/category-guides";
import { PageGuideSection, faqJsonLd } from "@/components/guide/PageGuideSection";
import { TestPasteBox } from "@/components/guide/TestPasteBox";

// Categories and landing pages (data/seo-pages) share this route. A landing page replaces a
// category with the same slug: /kaomoji/shrug is the richer Shrug landing page, which includes
// every kaomoji from the "Shrug & Meh" category.
export async function generateStaticParams() {
  const slugs = new Set([
    ...kaomojiCategories.map((cat) => cat.slug),
    ...getSeoPagesByHub("kaomoji").map((page) => page.slug),
  ]);
  return [...slugs].map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const landing = getSeoPage("kaomoji", slug);
  if (landing) {
    return pageMetadata({
      title: landing.title,
      absoluteTitle: true,
      description: landing.description,
      path: seoPagePath(landing),
    });
  }

  const category = kaomojiCategories.find((c) => c.slug === slug);
  if (!category) return {};

  const categoryKaomoji = kaomoji.filter((k) => k.category === slug);
  // Each kaomoji is 8–15 characters, so one keeps the title near Google's ~60-character limit.
  const preview = categoryKaomoji[0]?.character ?? "";

  return pageMetadata({
    title: `${category.name} Kaomoji ${preview} — Copy and Paste`,
    description: `${category.description}. Browse all ${categoryKaomoji.length} ${category.name.toLowerCase()} Japanese emoticons. One click to copy to clipboard.`,
    path: `/kaomoji/${slug}`,
  });
}

export default async function KaomojiCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const landing = getSeoPage("kaomoji", slug);
  if (landing) return <NichePage page={landing} />;

  const category = kaomojiCategories.find((c) => c.slug === slug);
  if (!category) notFound();

  const categoryItems = kaomoji.filter((k) => k.category === slug);
  const relatedCategories = kaomojiCategories.filter((c) => c.slug !== slug).slice(0, 4);
  const pageUrl = `${SITE_URL}/kaomoji/${slug}`;
  const guide = getKaomojiCategoryGuide(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Kaomoji", item: `${SITE_URL}/kaomoji` },
          { "@type": "ListItem", position: 3, name: category.name },
        ],
      },
      {
        "@type": "ItemList",
        name: `${category.name} Kaomoji`,
        numberOfItems: categoryItems.length,
        url: pageUrl,
        itemListElement: categoryItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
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
        <Link href="/kaomoji" className="hover:text-foreground transition-colors">
          Kaomoji
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground font-medium">{category.name}</span>
      </nav>

      <div className="flex items-center gap-3.5 mb-2">
        <h1 className="text-2xl sm:text-3xl font-bold">{category.name} Kaomoji</h1>
      </div>
      <p className="text-muted-foreground mb-6">
        {category.description}. Click any kaomoji to copy it to your clipboard instantly. {categoryItems.length} emoticons available.
      </p>
      {!guide && (
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          Kaomoji are text-based Japanese emoticons that work well in chats, profiles, captions, and notes. Copy a favorite below and keep the punctuation exactly as shown for the intended expression.
        </p>
      )}

      <StaticCharacterGrid
        items={categoryItems}
        gridId={`kaomoji-${category.slug}-grid`}
        isKaomoji
      />
      {guide && <TestPasteBox placeholder="Paste a kaomoji here to check every character copied, then add your message…" />}

      {/* Generous gap between the copyable grid and anything below, so a future ad can't catch stray taps. */}
      <AdSlot type="banner" className="mt-14" />

      {guide && (
        <div className="mt-14">
          <PageGuideSection slug={`kaomoji-${category.slug}`} guide={guide} />
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Other Kaomoji Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {relatedCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/kaomoji/${cat.slug}`}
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
        <h2 className="text-lg font-semibold mb-4">All {category.name} Text Emoticons</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-4">Kaomoji</th>
                <th className="text-left py-2 pr-4">Name</th>
                <th className="text-left py-2 pr-4">Keywords</th>
              </tr>
            </thead>
            <tbody>
              {categoryItems.map((item) => (
                <tr key={item.id} className="border-b border-border/50 hover:bg-muted/40 transition-colors">
                  <td className="py-2.5 pr-4 text-base font-mono font-medium">{item.character}</td>
                  <td className="py-2.5 pr-4">{item.name}</td>
                  <td className="py-2.5 pr-4 text-muted-foreground text-xs">
                    {item.keywords.slice(0, 4).join(", ")}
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
