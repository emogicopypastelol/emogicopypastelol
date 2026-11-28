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
import { EMOJI_CATEGORY_PAGE_SIZE } from "@/lib/emojiPagination";
import { ExploreMoreLinks } from "@/components/ExploreMoreLinks";
import { SITE_URL } from "@/lib/site";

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
    const preview = items
      .slice(0, 8)
      .map((e) => e.character)
      .join(" ");

    const title = `${cat.name} Emoji ${preview} — Copy and Paste`;
    const description = `${cat.description} Browse all ${items.length} ${cat.name.toLowerCase()} emoji. Click to copy and paste anywhere.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "website",
        url: `${SITE_URL}/emoji/${slug}`,
      },
      twitter: {
        card: "summary",
        title,
        description,
      },
      alternates: {
        canonical: `${SITE_URL}/emoji/${slug}`,
      },
    };
  }

  const emoji = getEmojiBySlug(slug);
  if (!emoji) return {};

  const title = `${emoji.character} ${emoji.name} Emoji — Copy & Paste`;
  const unicodeList = emoji.unicode?.join(", ") ?? "";
  const description = `Copy and paste the ${emoji.name} emoji (${emoji.character}).${unicodeList ? ` Unicode code point: ${unicodeList},` : ""} category: ${emoji.category}. Works across iOS, Android, macOS, and Windows.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${SITE_URL}/emoji/${slug}`,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    alternates: {
      canonical: `${SITE_URL}/emoji/${slug}`,
    },
  };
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

  const emojiCategory = emojiCategories.find((c) => c.slug === emoji.category);
  const categoryName = emojiCategory?.name ?? emoji.category.replace(/-/g, " ");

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
        description: `The ${emoji.name} emoji (${emoji.character}) categorized under ${emoji.category}.`,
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
          {emoji.category.replace(/-/g, " ")}
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground font-medium">{emoji.name}</span>
      </nav>

      <EmojiDetailClient emoji={emoji} />

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-3">Related Emojis</h2>
          <StaticCharacterGrid items={related} gridId="related-emoji-grid" />
        </section>
      )}

      <div className="mt-10">
        <AdSlot type="banner" />
      </div>

      <section className="mt-10 text-sm text-muted-foreground leading-relaxed space-y-3">
        <h2 className="text-base font-semibold text-foreground">
          About the {emoji.name} ({emoji.character}) Emoji
        </h2>
        <p>
          The <strong>{emoji.name}</strong> ({emoji.character}) was approved as part of Unicode and can be used on all major operating systems and web browsers including Apple iOS, macOS, Google Android, Windows, and Linux.
        </p>
        <p>
          To copy this emoji, click the green &ldquo;Copy Emoji&rdquo; button above or tap directly on the character. You can then paste it into any text message, social media post (X / Twitter, Instagram, TikTok), document, or code file.
        </p>
      </section>

      <ExploreMoreLinks />
    </div>
  );
}
