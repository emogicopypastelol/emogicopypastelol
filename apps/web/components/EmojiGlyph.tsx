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
  return (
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
}
