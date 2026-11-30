import { CollectionPage } from "@/components/CollectionPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Symbols Copy and Paste ♥ ★ → ∞ — All Symbols",
  description:
    "Copy and paste symbols: hearts, stars, arrows, math, currency, shapes, music notes, plus aesthetic bio, gaming name and checkmark sets. One click to copy.",
  socialTitle: "Symbols Copy and Paste — All Symbols",
  socialDescription:
    "Copy and paste hearts, stars, arrows, math symbols, currency signs, shapes, music notes, and more.",
  path: "/symbols",
});

export default function SymbolsPage() {
  return (
    <CollectionPage
      collection="symbols"
      title="Symbols — Copy and Paste"
      breadcrumb="Symbols"
      path="/symbols"
      noun="symbols"
      placeholder="Search symbols — try “heart”, “arrow”, “infinity”"
    />
  );
}
