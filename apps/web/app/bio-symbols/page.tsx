import { CollectionPage } from "@/components/CollectionPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Bio Symbols ✿ ꕥ — Aesthetic Instagram Bio Copy and Paste",
  description:
    "Copy aesthetic bio symbols for Instagram: sparkles, bows, cute and attitude symbols, divider lines, blue tick and invisible characters. One click to copy.",
  socialTitle: "Bio Symbols — Aesthetic Instagram Bio",
  socialDescription: "Sparkles, bows, cute and attitude symbols, dividers, blue tick and invisible characters for bios.",
  path: "/bio-symbols",
});

export default function BioSymbolsPage() {
  return (
    <CollectionPage
      collection="bio-symbols"
      title="Bio Symbols — Copy and Paste"
      breadcrumb="Bio Symbols"
      path="/bio-symbols"
      noun="symbols"
      placeholder="Search — try “sparkle”, “bow”, “tick”, “line”"
    />
  );
}
