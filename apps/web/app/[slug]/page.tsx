import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoPage, getSeoPagesByHub, seoPagePath } from "@/data/seo-pages";
import { NichePage } from "@/components/niche/NichePage";
import { pageMetadata } from "@/lib/site";

// Root-level landing pages (/invisible-space-free-fire, /whatsapp-blank-message, …). Static
// routes such as /emoji or /about always win over this segment; anything unlisted 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return getSeoPagesByHub("invisible-text").map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage("invisible-text", slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    absoluteTitle: true,
    description: page.description,
    path: seoPagePath(page),
  });
}

export default async function RootLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getSeoPage("invisible-text", slug);
  if (!page) notFound();
  return <NichePage page={page} />;
}
