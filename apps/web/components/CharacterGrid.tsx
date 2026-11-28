"use client";

import { useState } from "react";
import type { CharacterItem } from "@repo/types";
import { copyToClipboard } from "@/lib/clipboard";
import { addTrayItem } from "@/lib/storage";
import { isFlagEmoji, shouldRenderTwemoji, getTwemojiUrl } from "@/lib/flags";

function CharacterCell({ item }: { item: CharacterItem }) {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isFlag = isFlagEmoji(item.character, item.category);
  const useSvg = shouldRenderTwemoji(item.character, item.category);

  function handleClick() {
    copyToClipboard(item.character);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
    addTrayItem({ character: item.character, id: item.id });
  }

  return (
    <button
      className={item.type === "kaomoji" ? "kaomoji-cell" : "character-cell emoji-char"}
      onClick={handleClick}
      title={`${item.name} — Click to copy`}
      aria-label={item.name}
      type="button"
    >
      {copied && <span className="copy-feedback">✓</span>}
      {useSvg && !imgError ? (
        <img
          src={getTwemojiUrl(item.character)}
          alt={item.name}
          className={isFlag ? "flag-emoji-img" : "twemoji-emoji-img"}
          loading="lazy"
          draggable={false}
          onError={() => setImgError(true)}
        />
      ) : (
        <span>{item.character}</span>
      )}
    </button>
  );
}

/** Client-rendered counterpart of StaticCharacterGrid, for lazily loaded results. */
export function CharacterGrid({ items }: { items: CharacterItem[] }) {
  const isKaomojiGrid = items.some((i) => i.type === "kaomoji");

  return (
    <div className={isKaomojiGrid ? "kaomoji-grid" : "character-grid"}>
      {items.map((item) => (
        <CharacterCell key={item.id} item={item} />
      ))}
    </div>
  );
}
