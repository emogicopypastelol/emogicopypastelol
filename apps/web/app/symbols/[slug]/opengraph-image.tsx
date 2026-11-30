import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site";
import { loadOgFonts } from "@/lib/ogFonts";
import { getSeoPage } from "@/data/seo-pages";
import { renderSeoPageOgImage } from "@/lib/nicheOgImage";
import { symbolCategories, symbols } from "@repo/data";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Without static params this route renders on every request with max-age=0. An empty list keeps
// builds fast but caches each image after its first request.
export function generateStaticParams() {
  return [];
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const landing = getSeoPage("symbols", slug);
  if (landing) return renderSeoPageOgImage(landing);

  const Logo = (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <div
        style={{
          width: "52px",
          height: "52px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "14px",
          background: "#10b981",
          color: "white",
          fontSize: "30px",
          fontWeight: 700,
        }}
      >
        C
      </div>
      <div style={{ display: "flex", fontSize: "28px", fontWeight: 700, color: "#111827" }}>
        CopyPaste Unicode
      </div>
    </div>
  );

  const sharedWrapper = {
    width: "100%",
    height: "100%",
    display: "flex" as const,
    flexDirection: "column" as const,
    justifyContent: "space-between" as const,
    padding: "60px 70px",
    background: "#ffffff",
    color: "#111827",
    fontFamily: "sans-serif",
  };

  const category = symbolCategories.find((c) => c.slug === slug);
  if (category) {
    const categorySymbols = symbols.filter((s) => s.category === slug);
    const sample = categorySymbols.slice(0, 8).map((s) => s.character).join(" ");
    const subtitle = `${category.description || "Browse and copy symbols instantly."} (${categorySymbols.length} symbols)`;

    return new ImageResponse(
      (
        <div style={sharedWrapper}>
          {Logo}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", fontSize: "56px", fontWeight: 800, color: "#059669" }}>
              {category.name}
            </div>
            <div style={{ display: "flex", fontSize: "52px", letterSpacing: "10px" }}>
              {sample}
            </div>
            <div style={{ display: "flex", fontSize: "24px", color: "#6b7280" }}>
              {subtitle}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "#9ca3af",
              borderTop: "1px solid #e5e7eb",
              paddingTop: "20px",
            }}
          >
            {`${SITE_HOST}/symbols/${slug}`}
          </div>
        </div>
      ),
      { ...size, fonts: await loadOgFonts(category.name + sample + subtitle) }
    );
  }

  const symbol = symbols.find((s) => s.slug === slug);
  const char = symbol?.character || "∑";
  const name = symbol?.name || slug;
  const unicode = symbol?.unicode?.join(" ") || "";
  const symbolHeading = `${char} Symbol — Copy & Paste`;

  return new ImageResponse(
    (
      <div style={sharedWrapper}>
        {Logo}
        <div style={{ display: "flex", alignItems: "center", gap: "48px" }}>
          <div
            style={{
              fontSize: "128px",
              lineHeight: "1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "160px",
              height: "160px",
              background: "#f0fdf4",
              borderRadius: "32px",
              border: "2px solid #bbf7d0",
            }}
          >
            {char}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", fontSize: "52px", fontWeight: 800, color: "#111827" }}>
              {name}
            </div>
            <div style={{ display: "flex", fontSize: "26px", color: "#059669", fontWeight: 600 }}>
              {symbolHeading}
            </div>
            {unicode ? (
              <div style={{ display: "flex", fontSize: "20px", color: "#6b7280", fontFamily: "monospace" }}>
                {`Unicode: ${unicode}`}
              </div>
            ) : null}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            color: "#9ca3af",
            borderTop: "1px solid #e5e7eb",
            paddingTop: "20px",
          }}
        >
          {`${SITE_HOST}/symbols/${slug}`}
        </div>
      </div>
    ),
    { ...size, fonts: await loadOgFonts(char + name + symbolHeading + unicode) }
  );
}
