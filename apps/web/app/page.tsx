import type { Metadata } from "next";
import Link from "next/link";
import { emojiCategories } from "@repo/data";
import { getAllEmoji, getEmojiByCategory } from "@/lib/data";
import { EmojiPicker, type PickerSection } from "@/components/EmojiPicker";
import { EAGER_IMAGES, EmojiGrid } from "@/components/EmojiGrid";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PRIMARY_NAV } from "@/lib/navigation";
import { HUBS, getSeoPagesByHub } from "@/data/seo-pages";
import { CollectionPills } from "@/components/niche/CollectionCards";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Page() {
  const allEmoji = getAllEmoji();

  // The first category is in the HTML for an instant first paint; the rest load when needed.
  // Its grid is a Server Component, so hydration only attaches to its 168 tiles instead of
  // re-running EmojiGrid/EmojiGlyph for each one. It never needs client state: no emoji in the
  // first category (Smileys) supports skin tones.
  const sections: PickerSection[] = emojiCategories.map((category, index) => {
    const items = getEmojiByCategory(category.slug);
    return {
      slug: category.slug,
      name: category.name,
      count: items.length,
      items: [],
      ...(index === 0 && { grid: <EmojiGrid items={items} eagerImages={EAGER_IMAGES} roving /> }),
    };
  });

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: "Search, discover, and copy emoji, symbols, kaomoji and Unicode characters.",
        inLanguage: "en",
        publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        name: "Main navigation",
        itemListElement: PRIMARY_NAV.map((item, index) => ({
          "@type": "SiteNavigationElement",
          position: index + 1,
          name: item.label,
          url: `${SITE_URL}${item.href}`,
        })),
      },
    ],
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Popular Emoji",
    description:
      "Browse and copy over 1,800 emoji, symbols, and Unicode characters. One click to copy and paste anywhere.",
    numberOfItems: allEmoji.length,
    itemListElement: allEmoji.slice(0, 20).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${SITE_URL}/emoji/${item.slug}`,
    })),
  };

  return (
    <div className="home-shell">
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={jsonLd} />
      <h1 className="home-title">Emoji, Symbols &amp; Unicode — Copy and Paste</h1>
      <EmojiPicker sections={sections} />

      <section className="home-collections" aria-labelledby="popular-collections">
        <h2 id="popular-collections" className="niche-section__title">
          Popular Collections
        </h2>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {(["invisible-text", "symbols", "kaomoji"] as const).map((hub) => (
            <div key={hub}>
              <h3 className="niche-group-label">
                <Link href={HUBS[hub].path} className="hover:text-foreground">
                  {HUBS[hub].name}
                </Link>
              </h3>
              <CollectionPills pages={getSeoPagesByHub(hub)} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
