import type { Metadata } from "next";
import { getAllEmoji } from "@/lib/data";
import { StaticCharacterGrid } from "@/components/StaticCharacterGrid";
import { EmojiTray } from "@/components/EmojiTray";
import { AdSlot } from "@/components/AdSlot";
import { RemainingEmojiSection } from "@/components/RemainingEmojiSection";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

/** Rendered in the initial HTML; the rest load on scroll to keep the page small and LCP fast. */
const INITIAL_COUNT = 120;

export default function Page() {
  const allEmoji = getAllEmoji();
  const initialEmoji = allEmoji.slice(0, INITIAL_COUNT);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Popular Emoji",
    description:
      "Browse and copy over 1,800 emoji, symbols, and Unicode characters. One click to copy and paste anywhere.",
    numberOfItems: allEmoji.length,
    itemListElement: initialEmoji.slice(0, 20).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${SITE_URL}/emoji/${item.slug}`,
    })),
  };

  return (
    <div className="homepage-layout">
      Prithwi singh
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <aside className="homepage-sidebar hidden lg:block sticky top-20">
        <AdSlot type="sidebar" />
      </aside>

      <div className="homepage-center">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          Emoji, Symbols &amp; Unicode — Copy and Paste
        </h1>
        <p className="text-sm text-muted-foreground mt-1 mb-4">
          Click any emoji to copy it to your clipboard. Build combos with the tray below.
        </p>

        <EmojiTray />

        <section className="pt-[16px]">
          <StaticCharacterGrid items={initialEmoji} gridId="all-emoji-grid" />
        </section>

        <RemainingEmojiSection initialCount={INITIAL_COUNT} />

        <div className="mt-8">
          <AdSlot type="banner" />
        </div>
      </div>

      <aside className="homepage-sidebar hidden lg:block sticky top-20">
        <AdSlot type="sidebar" />
      </aside>
    </div>
  );
}

