import { CollectionPage } from "@/components/CollectionPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Popular Symbols ♥ ★ ₹ — Hearts, Stars, Arrows Copy and Paste",
  description:
    "Copy the most popular symbols: hearts, stars, arrows, religious symbols, the rupee sign and currency, plus a blank WhatsApp message. One click to copy.",
  socialTitle: "Popular Symbols — Copy and Paste",
  socialDescription: "Hearts, stars, arrows, religious and currency symbols, and blank message characters.",
  path: "/popular",
});

export default function PopularPage() {
  return (
    <CollectionPage
      collection="popular"
      title="Popular Symbols — Copy and Paste"
      breadcrumb="Popular"
      path="/popular"
      noun="symbols"
      placeholder="Search — try “heart”, “star”, “om”, “rupee”"
    />
  );
}
