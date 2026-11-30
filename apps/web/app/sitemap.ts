import type { MetadataRoute } from "next";
import {
  emojiCategories,
  symbolCategories,
  kaomojiCategories,
  symbols,
} from "@repo/data";
import { getAllEmoji, getEmojiByCategory } from "@/lib/data";
import {
  EMOJI_CATEGORY_PAGE_SIZE,
  emojiCategoryPagePath,
} from "@/lib/emojiPagination";
import { SITE_URL } from "@/lib/site";
import { seoPages, seoPagePath } from "@/data/seo-pages";

const configuredUpdatedAt = process.env.CONTENT_UPDATED_AT;
const configuredLastModified = configuredUpdatedAt
  ? new Date(configuredUpdatedAt)
  : undefined;

if (configuredLastModified && Number.isNaN(configuredLastModified.getTime())) {
  throw new Error("CONTENT_UPDATED_AT must be a valid ISO 8601 timestamp.");
}

const lastModifiedFields = configuredLastModified
  ? { lastModified: configuredLastModified }
  : {};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, ...lastModifiedFields, changeFrequency: "weekly", priority: 1.0 },
    { url: SITE_URL + "/emoji", ...lastModifiedFields, changeFrequency: "weekly", priority: 0.95 },
    { url: SITE_URL + "/symbols", ...lastModifiedFields, changeFrequency: "weekly", priority: 0.95 },
    { url: SITE_URL + "/kaomoji", ...lastModifiedFields, changeFrequency: "weekly", priority: 0.95 },
    { url: SITE_URL + "/gaming-names", ...lastModifiedFields, changeFrequency: "weekly", priority: 0.95 },
    { url: SITE_URL + "/bio-symbols", ...lastModifiedFields, changeFrequency: "weekly", priority: 0.95 },
    { url: SITE_URL + "/popular", ...lastModifiedFields, changeFrequency: "weekly", priority: 0.95 },
    { url: SITE_URL + "/invisible-text", ...lastModifiedFields, changeFrequency: "weekly", priority: 0.95 },
    { url: SITE_URL + "/about", ...lastModifiedFields, changeFrequency: "monthly", priority: 0.4 },
    { url: SITE_URL + "/contact", ...lastModifiedFields, changeFrequency: "yearly", priority: 0.3 },
    { url: SITE_URL + "/privacy-policy", ...lastModifiedFields, changeFrequency: "yearly", priority: 0.2 },
    { url: SITE_URL + "/terms", ...lastModifiedFields, changeFrequency: "yearly", priority: 0.2 },
    { url: SITE_URL + "/info", ...lastModifiedFields, changeFrequency: "monthly", priority: 0.3 },
  ];

  // High-intent landing pages. Listed before categories so /kaomoji/shrug (which replaced the
  // "Shrug & Meh" category page) keeps this priority after de-duplication.
  const landingPages: MetadataRoute.Sitemap = seoPages.map((page) => ({
    url: SITE_URL + seoPagePath(page),
    ...lastModifiedFields,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const emojiCategoryPages: MetadataRoute.Sitemap = emojiCategories.map((category) => ({
    url: SITE_URL + "/emoji/" + category.slug,
    ...lastModifiedFields,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const emojiCategoryPaginationPages: MetadataRoute.Sitemap = emojiCategories.flatMap((category) => {
    const pageCount = Math.ceil(
      getEmojiByCategory(category.slug).length / EMOJI_CATEGORY_PAGE_SIZE
    );
    return Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => {
      const pageNumber = index + 2;
      return {
        url: SITE_URL + emojiCategoryPagePath(category.slug, pageNumber),
        ...lastModifiedFields,
        changeFrequency: "weekly" as const,
        priority: 0.75,
      };
    });
  });

  const symbolCategoryPages: MetadataRoute.Sitemap = symbolCategories.map((category) => ({
    url: SITE_URL + "/symbols/" + category.slug,
    ...lastModifiedFields,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const symbolCategorySlugs = new Set(symbolCategories.map((category) => category.slug));
  const symbolDetailPages: MetadataRoute.Sitemap = symbols
    .filter((symbol) => !symbolCategorySlugs.has(symbol.slug))
    .map((symbol) => ({
      url: SITE_URL + "/symbols/" + symbol.slug,
      ...lastModifiedFields,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const kaomojiCategoryPages: MetadataRoute.Sitemap = kaomojiCategories.map((category) => ({
    url: SITE_URL + "/kaomoji/" + category.slug,
    ...lastModifiedFields,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const allEmoji = getAllEmoji();
  const emojiCategorySlugs = new Set(emojiCategories.map((category) => category.slug));
  const emojiDetailPages: MetadataRoute.Sitemap = allEmoji
    .filter((item) => !emojiCategorySlugs.has(item.slug))
    .map((item) => ({
      url: SITE_URL + "/emoji/" + item.slug,
      ...lastModifiedFields,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const allEntries = [
    ...staticPages,
    ...landingPages,
    ...emojiCategoryPages,
    ...emojiCategoryPaginationPages,
    ...symbolCategoryPages,
    ...symbolDetailPages,
    ...kaomojiCategoryPages,
    ...emojiDetailPages,
  ];

  const seenUrls = new Set<string>();
  const uniqueEntries: MetadataRoute.Sitemap = [];
  for (const entry of allEntries) {
    if (!seenUrls.has(entry.url)) {
      seenUrls.add(entry.url);
      uniqueEntries.push(entry);
    }
  }

  return uniqueEntries;
}