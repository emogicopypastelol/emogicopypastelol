import Link from "next/link";
import { Copy } from "lucide-react";
import { NavbarClient } from "./NavbarClient";
import { EmojiCategoryPillNav } from "./EmojiCategoryPillNav";
import { HideOnHome } from "./HideOnHome";

/**
 * Server-rendered shell; only the menus inside NavbarClient ship JS. Not sticky: on the homepage
 * the picker's search and category bar are what stays on screen.
 */
export function Navbar() {
  return (
    <>
      <header className="w-full border-b border-border bg-background">
        <div className="relative flex h-14 w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10">
          <Link
            href="/"
            aria-label="CopyPaste Unicode — Home"
            title="CopyPaste Unicode"
            className="group flex shrink-0 items-center gap-2 select-none"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-primary-foreground transition-transform duration-150 group-hover:scale-[1.03]">
              <Copy size={17} strokeWidth={2.2} />
            </span>
            <span className="whitespace-nowrap text-[17px] font-bold leading-none tracking-[-0.02em] text-foreground">
              CopyPaste
            </span>
          </Link>

          <NavbarClient />
        </div>
      </header>

      <HideOnHome>
        <EmojiCategoryPillNav />
      </HideOnHome>
    </>
  );
}
