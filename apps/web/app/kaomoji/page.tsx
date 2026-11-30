import { CollectionPage } from "@/components/CollectionPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Kaomoji Copy and Paste ¯\_(ツ)_/¯ — Japanese Emoticons",
  description:
    "Copy and paste Japanese kaomoji: shrug ¯\_(ツ)_/¯, table flip, Lenny face, cute bears and cats, plus happy, love and crying text faces. One click to copy.",
  socialTitle: "Kaomoji Copy and Paste — Japanese Emoticons",
  socialDescription:
    "Browse and copy cute Japanese kaomoji emoticons. Shrug, happy, love, cute, sad, angry table flip, animal bears, and cool text faces.",
  path: "/kaomoji",
});

export default function KaomojiPage() {
  return (
    <CollectionPage
      collection="kaomoji"
      title="Kaomoji — Copy and Paste Japanese Emoticons"
      breadcrumb="Kaomoji"
      path="/kaomoji"
      noun="kaomoji"
      placeholder="Search kaomoji — try “shrug”, “cat”, “cry”"
    />
  );
}
