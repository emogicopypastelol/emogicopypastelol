import { getCollection, type CollectionKey } from "@/lib/collections";
import { SITE_URL } from "@/lib/site";
import { CollectionPicker } from "./CollectionPicker";
import { JsonLd } from "./JsonLd";

/**
 * A collection's main page, laid out like the homepage: a small title, then the picker.
 * No body copy on purpose; the sections link to their own pages, which carry the text.
 */
export function CollectionPage({
  collection,
  title,
  breadcrumb,
  path,
  noun,
  placeholder,
}: {
  collection: CollectionKey;
  /** The page's H1. */
  title: string;
  /** Breadcrumb name, e.g. "Kaomoji". */
  breadcrumb: string;
  path: string;
  noun: string;
  placeholder: string;
}) {
  const sections = getCollection(collection);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: breadcrumb, item: `${SITE_URL}${path}` },
        ],
      },
      {
        "@type": "ItemList",
        name: title,
        numberOfItems: sections.length,
        itemListElement: sections
          .filter((section) => section.href)
          .map((section, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: section.name,
            url: `${SITE_URL}${section.href}`,
          })),
      },
    ],
  };

  return (
    <div className="home-shell">
      <JsonLd data={jsonLd} />
      <h1 className="home-title">{title}</h1>
      <CollectionPicker sections={sections} noun={noun} placeholder={placeholder} />
    </div>
  );
}
