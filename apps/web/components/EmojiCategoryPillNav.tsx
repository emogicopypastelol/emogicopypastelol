import Link from "next/link";
import {
  ArrowRight,
  Flag,
  Gamepad2,
  Hand,
  Lightbulb,
  PawPrint,
  Plane,
  Shapes,
  Smile,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { emojiCategories } from "@repo/data";

// Same icons as the homepage picker's category bar.
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "smileys-emotion": Smile,
  "people-body": Hand,
  "animals-nature": PawPrint,
  "food-drink": Utensils,
  "travel-places": Plane,
  activities: Gamepad2,
  objects: Lightbulb,
  symbols: Shapes,
  flags: Flag,
};

/** Small, crawlable category shortcuts displayed directly below the main navbar. */
export function EmojiCategoryPillNav() {
  return (
    <div className="emoji-category-strip">
      <nav className="emoji-category-strip__scroll" aria-label="Emoji categories">
        <div className="emoji-category-strip__items">
          {emojiCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.slug];
            if (!Icon) return null;
            return (
              <Link key={category.slug} href={`/emoji/${category.slug}`} className="emoji-category-pill">
                <Icon size={17} strokeWidth={2} aria-hidden="true" />
                <span>{category.name}</span>
              </Link>
            );
          })}
          <Link href="/" className="emoji-category-pill emoji-category-pill--all">
            <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            <span>Emoji picker</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
