import { codePoints, type CopyGroup } from "@/data/seo-pages";
import { CopyCardsHandler } from "./CopyCardsHandler";

/** Spacious cards: large symbol, short name, Unicode and keyboard-shortcut badges. */
export function UtilityGrid({ groups, id }: { groups: readonly CopyGroup[]; id: string }) {
  return (
    <div id={id} className="space-y-5">
      {groups.map((group) => (
        <section key={group.label} aria-label={group.label}>
          <h2 className="niche-group-label">{group.label}</h2>
          <div className="utility-grid">
            {group.items.map((item) => (
              <button
                key={item.char}
                type="button"
                className="copy-flash utility-card"
                data-copy={item.char}
                aria-label={`Copy ${item.name}: ${item.char}`}
              >
                <span className="utility-card__glyph emoji-char">{item.char}</span>
                <span className="utility-card__name">{item.name}</span>
                <span className="flex flex-wrap justify-center gap-1">
                  <span className="niche-badge font-mono">{codePoints(item.char)}</span>
                  {item.shortcuts?.map((shortcut) => (
                    <span key={shortcut} className="niche-badge niche-badge--key">
                      {shortcut}
                    </span>
                  ))}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <CopyCardsHandler containerId={id} />
    </div>
  );
}
