import { isFlagEmoji, shouldRenderTwemoji, getTwemojiUrl } from "@/lib/flags";

/** Native emoji, or a Twemoji SVG where Windows can't draw it (flags, newer ZWJ sequences). */
export function EmojiGlyph({
  character,
  name,
  category,
  eager = false,
}: {
  character: string;
  name: string;
  category?: string;
  eager?: boolean;
}) {
  if (!shouldRenderTwemoji(character, category)) return <span>{character}</span>;

  const isFlag = isFlagEmoji(character, category);
  const img = (
    <img
      src={getTwemojiUrl(character)}
      alt={name}
      className={isFlag ? "flag-emoji-img" : "twemoji-emoji-img"}
      width={isFlag ? 23 : 22}
      height={isFlag ? 17 : 22}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
  if (!eager) return img;

  // React auto-adds <link rel="preload"> for every non-lazy <img>, and Next.js link prefetching
  // carries those hints into whichever page did the prefetching (e.g. the home page receiving
  // /emoji/flags' flags), where they go unused. React skips images inside <picture>; the <img>
  // is still in the HTML, so it loads just as early.
  return <picture className="emoji-img-wrap">{img}</picture>;
}
