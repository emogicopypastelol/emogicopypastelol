import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/ogFonts";
import { SITE_URL } from "@/lib/site";
import { codePoints, HUBS, seoPagePath, type SeoPage } from "@/data/seo-pages";

export const OG_SIZE = { width: 1200, height: 630 };

/** 1200×630 social card for landing and hub pages. */
export async function renderLandingOgImage({
  heading,
  sample,
  footer,
  eyebrow,
}: {
  heading: string;
  sample: string;
  footer: string;
  eyebrow: string;
}) {
  const host = new URL(SITE_URL).host;
  const footerText = `${host}${footer}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 70px",
          background: "#ffffff",
          color: "#111827",
          fontFamily: "sans-serif",
        }}
      >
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
          <div style={{ display: "flex", fontSize: "28px", fontWeight: 700 }}>CopyPaste Unicode</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", fontSize: "22px", fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: "2px" }}>
            {eyebrow}
          </div>
          <div style={{ display: "flex", fontSize: "54px", fontWeight: 800, lineHeight: 1.15 }}>{heading}</div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              fontSize: "40px",
              padding: "10px 24px",
              borderRadius: "16px",
              background: "#f0fdf4",
              border: "2px solid #bbf7d0",
            }}
          >
            {sample}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: "20px", color: "#9ca3af", borderTop: "1px solid #e5e7eb", paddingTop: "20px" }}>
          {footerText}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await loadOgFonts(eyebrow + heading + sample + footerText) }
  );
}

export function renderSeoPageOgImage(page: SeoPage) {
  const groups = page.groups ?? [];
  const sample = page.invisible
    ? page.invisible.options.map((o) => `${o.name} ${codePoints(o.char)}`).join("  ·  ")
    : page.layoutType === "wide-cards"
      ? // Long text art: the lead item of the first two groups.
        groups.slice(0, 2).map((g) => g.items[0]!.char).join("   ")
      : groups.flatMap((g) => g.items).slice(0, 7).map((i) => i.char).join(" ");

  return renderLandingOgImage({
    eyebrow: HUBS[page.hub].name,
    heading: page.title,
    sample,
    footer: seoPagePath(page),
  });
}
