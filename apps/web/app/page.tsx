import type { Metadata } from "next";
import { emojiCategories } from "@repo/data";
import { getAllEmoji, getEmojiByCategory } from "@/lib/data";
import { EmojiPicker, type PickerSection } from "@/components/EmojiPicker";
import type { GridItem } from "@/components/EmojiGrid";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

// Only what a tile needs: the server-rendered first section is serialized into the page.
const toGridItem = ({ id, character, name, category, skinToneSupport }: GridItem): GridItem => ({
  id,
  character,
  name,
  category,
  ...(skinToneSupport && { skinToneSupport }),
});

export default function Page() {
  const allEmoji = getAllEmoji();

  // The first category is in the HTML for an instant first paint; the rest load right after.
  const sections: PickerSection[] = emojiCategories.map((category, index) => {
    const items = getEmojiByCategory(category.slug);
    return {
      slug: category.slug,
      name: category.name,
      count: items.length,
      items: index === 0 ? items.map(toGridItem) : [],
    };
  });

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="home-title">Emoji, Symbols &amp; Unicode — Copy and Paste</h1>
      <EmojiPicker sections={sections} />
    </div>
  );
}
