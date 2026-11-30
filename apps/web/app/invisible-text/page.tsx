import { HUBS, getSeoPagesByHub, seoPagePath } from "@/data/seo-pages";
import { BRAILLE_BLANK, HANGUL_FILLER, ZERO_WIDTH_SPACE } from "@/data/seo-pages/invisible";
import type { InvisibleConfig } from "@/data/seo-pages/types";
import { Breadcrumbs, breadcrumbJsonLd, type Crumb } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { CollectionCards } from "@/components/niche/CollectionCards";
import { InvisibleCopyPanel } from "@/components/niche/InvisibleCopyPanel";
import { SITE_URL, pageMetadata } from "@/lib/site";

const hub = HUBS["invisible-text"];

export const metadata = pageMetadata({
  title: "Invisible Text Copy and Paste — Blank Characters",
  description:
    "Copy invisible text and blank characters in one tap: Hangul Filler, Braille Blank and Zero Width Space for game names, WhatsApp chats and Instagram bios.",
  path: hub.path,
});

const GENERAL_BLANKS: InvisibleConfig = {
  options: [
    {
      char: HANGUL_FILLER,
      name: "Hangul Filler",
      note: "Wide blank for game nicknames and display names.",
      recommended: true,
    },
    { char: BRAILLE_BLANK, name: "Braille Blank", note: "Survives trimming in chats, bios and captions." },
    { char: ZERO_WIDTH_SPACE, name: "Zero Width Space", note: "No width at all; joins or splits text invisibly." },
  ],
  sizes: [
    { label: "Small", count: 1 },
    { label: "Medium", count: 3 },
    { label: "Large", count: 10 },
  ],
};

export default function InvisibleTextHubPage() {
  const pages = getSeoPagesByHub("invisible-text");
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: hub.name, path: hub.path },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd(crumbs),
      {
        "@type": "ItemList",
        name: "Invisible Text Collections",
        numberOfItems: pages.length,
        itemListElement: pages.map((page, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: page.navLabel,
          url: `${SITE_URL}${seoPagePath(page)}`,
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={crumbs} className="mb-4" />

      <header className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Invisible Text &amp; Blank Characters</h1>
        <p className="mt-2 text-muted-foreground">
          Copy an invisible character in one tap, paste it in the test box to confirm, then use it in a game name,
          chat or bio.
        </p>
      </header>

      <InvisibleCopyPanel config={GENERAL_BLANKS} />

      <section className="mt-10" aria-labelledby="invisible-collections">
        <h2 id="invisible-collections" className="niche-section__title mb-4">
          Invisible Text by Platform
        </h2>
        <CollectionCards pages={pages} />
      </section>

      <section className="niche-section mt-8 space-y-3 text-sm leading-relaxed text-muted-foreground">
        <h2 className="niche-section__title text-foreground">What is invisible text?</h2>
        <p>
          Invisible text is made of Unicode characters that take up a slot in a string but draw nothing on screen.
          Apps trim ordinary spaces from names and messages, but they treat characters such as the Hangul Filler
          (U+3164) and Braille Pattern Blank (U+2800) as real letters, so the gap survives.
        </p>
        <p>
          Each platform filters differently: games limit which blanks a nickname accepts, WhatsApp needs at least one
          non-space character to send, and Instagram removes empty lines from bios. The pages above give the blank
          that works best on each one.
        </p>
      </section>
    </div>
  );
}
