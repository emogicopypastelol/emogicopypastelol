import type { CopyGroup } from "@/data/seo-pages";
import { CopyCardsHandler } from "./CopyCardsHandler";

/** Auto-width pill cards for multi-character text (kaomoji, dividers, text art) that must never wrap. */
export function WideCardGrid({ groups, id }: { groups: readonly CopyGroup[]; id: string }) {
  return (
    <div id={id} className="space-y-5">
      {groups.map((group) => (
        <section key={group.label} aria-label={group.label}>
          <h2 className="niche-group-label">{group.label}</h2>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <button
                key={item.char}
                type="button"
                className="copy-flash wide-card"
                data-copy={item.char}
                title={`Copy ${item.name}`}
                aria-label={`Copy ${item.name}: ${item.char}`}
              >
                <span className="wide-card__text">{item.char}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <CopyCardsHandler containerId={id} />
    </div>
  );
}
