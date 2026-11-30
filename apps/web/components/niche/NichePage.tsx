import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  HUBS,
  codePoints,
  getRelatedPages,
  htmlEntity,
  isBlank,
  isCombiningMark,
  seoPagePath,
  type SeoPage,
} from "@/data/seo-pages";
import { Breadcrumbs, breadcrumbJsonLd, type Crumb } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { SITE_URL } from "@/lib/site";
import { InvisibleCopyPanel } from "./InvisibleCopyPanel";
import { PageGuideSection, faqJsonLd } from "@/components/guide/PageGuideSection";
import { SymbolBuilder } from "./SymbolBuilder";
import { TestPasteBox } from "@/components/guide/TestPasteBox";
import { UtilityGrid } from "./UtilityGrid";
import { WideCardGrid } from "./WideCardGrid";

/** Shared template for every programmatic landing page; all content is in the static HTML. */
export function NichePage({ page }: { page: SeoPage }) {
  const hub = HUBS[page.hub];
  const path = seoPagePath(page);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: hub.name, path: hub.path },
    { name: page.navLabel, path },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd(crumbs),
      {
        "@type": "WebPage",
        name: page.title,
        description: page.description,
        url: `${SITE_URL}${path}`,
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", name: "CopyPaste Unicode", url: SITE_URL },
      },
      faqJsonLd(page.guide),
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={crumbs} className="mb-4" />

      <header className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{page.title}</h1>
        <p className="mt-2 text-muted-foreground">{page.intro}</p>
      </header>

      <CopyInterface page={page} />

      {/* Generous gap between the copy buttons and anything below, so a future ad here can't catch stray taps. */}
      <AdSlot type="banner" className="mt-14" />

      <div className="mt-14 space-y-5">
        <PageGuideSection slug={page.slug} guide={page.guide} />
        <UnicodeTableCard page={page} />
        <RelatedCard page={page} hubName={hub.name} hubPath={hub.path} />
      </div>
    </div>
  );
}

function CopyInterface({ page }: { page: SeoPage }) {
  const gridId = `${page.slug}-copy`;
  switch (page.layoutType) {
    case "invisible":
      return <InvisibleCopyPanel config={page.invisible!} />;
    case "builder":
      return <SymbolBuilder groups={page.groups!} placeholder="Type your name or bio, then tap symbols to add them…" />;
    case "wide-cards":
      return (
        <>
          <WideCardGrid groups={page.groups!} id={gridId} />
          <TestPasteBox placeholder="Paste here to check every piece copied, then edit or add text around it…" />
        </>
      );
    case "utility-grid":
      return (
        <>
          <UtilityGrid groups={page.groups!} id={gridId} />
          <TestPasteBox placeholder="Paste a symbol here to preview it in your font, or type text around it…" />
        </>
      );
  }
}

function CharacterCell({ char }: { char: string }) {
  if (isBlank(char)) {
    return (
      <span className="niche-blank-chip" title="Invisible character">
        {char === "\n" ? "↵" : char}
      </span>
    );
  }
  return <span className="emoji-char text-2xl">{isCombiningMark(char) ? `◌${char}` : char}</span>;
}

function UnicodeTableCard({ page }: { page: SeoPage }) {
  return (
    <section className="niche-section" aria-labelledby={`${page.slug}-unicode`}>
      <h2 id={`${page.slug}-unicode`} className="niche-section__title">
        Unicode Details
      </h2>
      <div className="niche-table-wrap mt-4">
        <table className="niche-table">
          <thead>
            <tr>
              <th scope="col">Character</th>
              <th scope="col">Name</th>
              <th scope="col">Code Point</th>
              <th scope="col">HTML Entity</th>
              <th scope="col">Meaning / Use</th>
            </tr>
          </thead>
          <tbody>
            {page.unicode.map((row) => (
              <tr key={row.name}>
                <td>
                  <CharacterCell char={row.char} />
                </td>
                <td className="font-medium">{row.name}</td>
                <td>
                  <code className="niche-code">{codePoints(row.char)}</code>
                </td>
                <td>
                  <code className="niche-code">{htmlEntity(row)}</code>
                </td>
                <td className="text-muted-foreground">{row.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RelatedCard({ page, hubName, hubPath }: { page: SeoPage; hubName: string; hubPath: string }) {
  return (
    <section className="niche-section" aria-labelledby={`${page.slug}-related`}>
      <h2 id={`${page.slug}-related`} className="niche-section__title">
        Related Collections
      </h2>
      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {getRelatedPages(page).map((related) => (
          <li key={related.slug}>
            <Link href={seoPagePath(related)} className="niche-related-link">
              <span className="niche-related-link__glyph">{related.glyph}</span>
              <span className="min-w-0 flex-1 truncate">{related.navLabel}</span>
              <ArrowRight size={15} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <Link href={hubPath} className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline">
        Browse all {hubName.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
}
