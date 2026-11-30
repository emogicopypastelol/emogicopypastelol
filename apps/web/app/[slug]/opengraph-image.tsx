import { notFound } from "next/navigation";
import { getSeoPage } from "@/data/seo-pages";
import { OG_SIZE, renderSeoPageOgImage } from "@/lib/nicheOgImage";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";

// Same as the other OG routes: rendered on first request, then cached.
export function generateStaticParams() {
  return [];
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getSeoPage("invisible-text", slug);
  if (!page) notFound();
  return renderSeoPageOgImage(page);
}
