import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPageClient } from "./client";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search",
  description: "Search for emoji, symbols, and Unicode characters.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE_URL}/search` },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Search Characters</h1>
      {/* useSearchParams opts the box out of prerendering; the fallback holds its height. */}
      <Suspense fallback={<div className="h-11" />}>
        <SearchPageClient />
      </Suspense>
    </div>
  );
}
