import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { emojiCategories } from "@repo/data";
import { getAllEmoji, getEmojiBySlug, getEmojiByCategory } from "@/lib/data";
import { EmojiDetailClient } from "./client";
import { StaticCharacterGrid } from "@/components/StaticCharacterGrid";
import { AdSlot } from "@/components/AdSlot";
import { CategoryView } from "./CategoryView";
import { EmojiFacts, describeEmoji } from "./EmojiFacts";
import { EMOJI_CATEGORY_PAGE_SIZE } from "@/lib/emojiPagination";
import { ExploreMoreLinks } from "@/components/ExploreMoreLinks";
import { SITE_URL, pageMetadata } from "@/lib/site";

const TITLE_PREVIEW_COUNT = 3;

// Categories and individual emoji share the /emoji/[slug] route.
export async function generateStaticParams() {
  const categorySlugs = new Set(emojiCategories.map((cat) => cat.slug));
  const emoji = getAllEmoji();

  // A collision would silently make an emoji page unreachable, so fail the build instead.
  const collision = emoji.find((item) => categorySlugs.has(item.slug));
  if (collision) {
    throw new Error(
      `[Routing Invariant] Collision detected: emoji slug "${collision.slug}" conflicts with category slug "${collision.slug}".`
    );
  }

  return [
    ...emojiCategories.map((cat) => ({ slug: cat.slug })),
    ...emoji.map((item) => ({ slug: item.slug })),
  ];
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const cat = emojiCategories.find((c) => c.slug === slug);
  if (cat) {
    const items = getEmojiByCategory(slug);
    // Google shows ~60 title characters; three emoji are enough to signal the category.
    const preview = items
      .slice(0, TITLE_PREVIEW_COUNT)
      .map((e) => e.character)
      .join(" ");

    return pageMetadata({
      title: `${cat.name} Emoji ${preview} — Copy and Paste`,
      description: `${cat.description}. Browse all ${items.length} ${cat.name.toLowerCase()} emoji. Click to copy and paste anywhere.`,
      path: `/emoji/${slug}`,
    });
  }

  const emoji = getEmojiBySlug(slug);
  if (!emoji) return {};

  const unicodeList = emoji.unicode?.join(", ");
  return pageMetadata({
    title: `${emoji.character} ${emoji.name} Emoji — Copy & Paste`,
    description: `Copy and paste the ${emoji.name} emoji (${emoji.character}).${unicodeList ? ` Unicode code point: ${unicodeList}.` : ""} Category: ${getEmojiCategoryName(emoji.category)}. Works across iOS, Android, macOS, and Windows.`,
    path: `/emoji/${slug}`,
  });
}

function getEmojiCategoryName(slug: string) {
  return emojiCategories.find((c) => c.slug === slug)?.name ?? slug.replace(/-/g, " ");
}

export default async function EmojiOrCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cat = emojiCategories.find((c) => c.slug === slug);
  if (cat) {
    const items = getEmojiByCategory(slug);
    return (
      <CategoryView
        category={cat}
        items={items.slice(0, EMOJI_CATEGORY_PAGE_SIZE)}
        totalCount={items.length}
        currentPage={1}
        totalPages={Math.ceil(items.length / EMOJI_CATEGORY_PAGE_SIZE)}
        startIndex={0}
      />
    );
  }

  const emoji = getEmojiBySlug(slug);
  if (!emoji) notFound();

  const related = getEmojiByCategory(emoji.category)
    .filter((e) => e.id !== emoji.id)
    .slice(0, 30);

  const categoryName = getEmojiCategoryName(emoji.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Emoji", item: `${SITE_URL}/emoji` },
          {
            "@type": "ListItem",
            position: 3,
            name: categoryName,
            item: `${SITE_URL}/emoji/${emoji.category}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: emoji.name,
          },
        ],
      },
      {
        "@type": "DefinedTerm",
        name: `${emoji.character} ${emoji.name}`,
        description: `The ${emoji.name} emoji (${emoji.character}) categorized under ${categoryName}.`,
        termCode: emoji.unicode?.join(" ") ?? "",
        url: `${SITE_URL}/emoji/${emoji.slug}`,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Unicode Standard",
        },
      },
    ],
  };

  return (
    <div className="content-shell mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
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
        <Link href="/emoji" className="hover:text-foreground transition-colors">
          Emoji
        </Link>
        <ChevronRight size={12} />
        <Link
          href={`/emoji/${emoji.category}`}
          className="hover:text-foreground transition-colors capitalize"
        >
          {categoryName}
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground font-medium">{emoji.name}</span>
      </nav>

      <EmojiDetailClient emoji={emoji} categoryName={categoryName} />

      <EmojiFacts emoji={emoji} categoryName={categoryName} allEmoji={getAllEmoji()} />

      {emoji.keywords.length > 0 && (
        <section className="mt-8 space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground">Keywords & Search Terms</h2>
          <div className="flex flex-wrap gap-1.5">
            {emoji.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium"
              >
                #{kw}
              </span>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-3">Related Emojis</h2>
          <StaticCharacterGrid items={related} gridId="related-emoji-grid" />
        </section>
      )}

      <AdSlot type="banner" className="mt-10" />

      <section className="mt-10 text-sm text-muted-foreground leading-relaxed space-y-3">
        <h2 className="text-base font-semibold text-foreground">
          About the {emoji.name} ({emoji.character}) Emoji
        </h2>
        <p>{describeEmoji(emoji, categoryName).join(" ")}</p>
        <p>
          Tap the emoji or the &ldquo;Copy Emoji&rdquo; button to copy it, then paste it into a message, post, document or code.
        </p>
      </section>

      <ExploreMoreLinks />
    </div>
  );
}
