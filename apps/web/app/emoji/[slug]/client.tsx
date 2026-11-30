"use client";

import { useState } from "react";
import { Copy, Check, Code } from "lucide-react";
import type { CharacterItem } from "@repo/types";
import { copyCharacter, copyText } from "@/lib/copyActions";
import { shouldRenderTwemoji, getTwemojiUrl } from "@/lib/flags";

type CopyTarget = "char" | "shortcode" | "unicode";

export function EmojiDetailClient({ emoji, categoryName }: { emoji: CharacterItem; categoryName: string }) {
  const [copiedType, setCopiedType] = useState<CopyTarget | null>(null);

  function handleCopy(text: string, type: CopyTarget) {
    if (type === "char") copyCharacter(text, emoji.id);
    else copyText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1500);
  }

  const unicodeStr = emoji.unicode?.join(" ") ?? "";
  const shortcode = `:${emoji.slug.replace(/-/g, "_")}:`;
  const useSvg = shouldRenderTwemoji(emoji.character, emoji.category);

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-sm">
        <button
          onClick={() => handleCopy(emoji.character, "char")}
          className="relative group w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-muted/60 hover:bg-muted flex items-center justify-center text-7xl sm:text-8xl emoji-char transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          title={`Click to copy ${emoji.character}`}
          type="button"
        >
          {useSvg ? (
            <img
              src={getTwemojiUrl(emoji.character)}
              alt={emoji.name}
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain pointer-events-none"
              width={112}
              height={112}
              fetchPriority="high"
              draggable={false}
            />
          ) : (
            <span>{emoji.character}</span>
          )}
          {copiedType === "char" && (
            <div className="absolute top-3 right-3 text-primary animate-fade-in">
              <Check size={24} strokeWidth={3} />
            </div>
          )}
        </button>

        <div className="flex-1 text-center sm:text-left space-y-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {emoji.name}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              <span className="font-mono">{unicodeStr}</span>
              <span className="mx-1.5 text-border">•</span>
              <span>{categoryName}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1.5">
            <button
              onClick={() => handleCopy(emoji.character, "char")}
              className={`h-10 px-4 rounded-xl font-semibold text-sm transition-all duration-150 flex items-center gap-2 shadow-sm whitespace-nowrap ${
                copiedType === "char"
                  ? "bg-emerald-600 text-white scale-95"
                  : "bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow"
              }`}
              aria-label={`Copy ${emoji.name} emoji`}
              type="button"
            >
              {copiedType === "char" ? (
                <>
                  <Check size={16} />
                  <span>Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Copy Emoji</span>
                </>
              )}
            </button>

            <button
              onClick={() => handleCopy(shortcode, "shortcode")}
              className="h-10 min-w-33 px-3 rounded-xl border border-border bg-background hover:bg-muted text-left transition-colors flex flex-col justify-center gap-0.5"
              title={`Copy shortcode: ${shortcode}`}
              aria-label={`Copy shortcode ${shortcode}`}
              type="button"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Shortcode</span>
              <span className="flex items-center gap-1.5 text-xs font-mono text-foreground">
                <Code size={12} />
                {copiedType === "shortcode" ? "Copied" : shortcode}
              </span>
            </button>

            <button
              onClick={() => handleCopy(unicodeStr, "unicode")}
              className="h-10 min-w-29 px-3 rounded-xl border border-border bg-background hover:bg-muted text-left transition-colors flex flex-col justify-center gap-0.5"
              title={`Copy codepoint: ${unicodeStr}`}
              aria-label={`Copy Unicode codepoint ${unicodeStr}`}
              type="button"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Unicode</span>
              <span className="text-xs font-mono text-foreground">
                {copiedType === "unicode" ? "Copied" : unicodeStr}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
