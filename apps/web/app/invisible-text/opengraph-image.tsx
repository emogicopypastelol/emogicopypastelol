import { OG_SIZE, renderLandingOgImage } from "@/lib/nicheOgImage";

export const runtime = "nodejs";
export const alt = "Invisible Text & Blank Characters — Copy and Paste";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderLandingOgImage({
    eyebrow: "Invisible Text",
    heading: "Invisible Text & Blank Characters — Copy and Paste",
    sample: "U+3164  ·  U+2800  ·  U+200B",
    footer: "/invisible-text",
  });
}
