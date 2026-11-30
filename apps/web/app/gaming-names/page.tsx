import { CollectionPage } from "@/components/CollectionPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Gaming Name Symbols ꧁亗꧂ — Free Fire & BGMI Stylish Names",
  description:
    "Copy stylish gaming name symbols for Free Fire and BGMI: ꧁ ꧂ brackets, clan tags, crowns, wings, weapons and invisible name characters in one click.",
  socialTitle: "Gaming Name Symbols — Free Fire & BGMI",
  socialDescription: "Brackets, clan tags, crowns, wings, weapons and invisible characters for gaming names.",
  path: "/gaming-names",
});

export default function GamingNamesPage() {
  return (
    <CollectionPage
      collection="gaming-names"
      title="Gaming Name Symbols — Copy and Paste"
      breadcrumb="Gaming Names"
      path="/gaming-names"
      noun="symbols"
      placeholder="Search — try “crown”, “wing”, “gun”, “bracket”"
    />
  );
}
