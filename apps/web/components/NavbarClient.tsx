"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

// Lazy-loaded: defers the CategoryMegaMenu bundle (~11 KB) until first interaction.
const CategoryMegaMenu = dynamic(
  () => import("./CategoryMegaMenu").then((m) => ({ default: m.CategoryMegaMenu })),
  { ssr: false, loading: () => null }
);

const MAIN_LINKS = [
  { href: "/emoji", label: "Emoji" },
  { href: "/symbols", label: "Symbols" },
  { href: "/kaomoji", label: "Kaomoji" },
] as const;

/** Desktop links + Categories mega menu, and the mobile hamburger drawer. */
export function NavbarClient() {
  const pathname = usePathname();

  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categoriesTriggerRef = useRef<HTMLButtonElement>(null);

  const isCategoryActive = MAIN_LINKS.some(({ href }) => pathname.startsWith(href));

  useEffect(() => {
    setIsCategoriesOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className="hidden md:flex items-center gap-2 mr-auto"
        style={{ marginLeft: 36 }}
        aria-label="Main Navigation"
      >
        {MAIN_LINKS.map(({ href, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "flex h-10 items-center rounded-lg px-3 text-[15px] outline-none transition-colors",
                active
                  ? "font-semibold text-accent-text"
                  : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {label}
            </Link>
          );
        })}
        <button
          ref={categoriesTriggerRef}
          type="button"
          onClick={() => setIsCategoriesOpen((prev) => !prev)}
          aria-expanded={isCategoriesOpen}
          aria-haspopup="true"
          className={cn(
            "relative flex h-10 items-center gap-1.5 rounded-lg px-3 text-[15px] outline-none transition-colors",
            isCategoriesOpen || isCategoryActive
              ? "font-semibold text-accent-text"
              : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <span>Categories</span>
          <ChevronDown
            size={15}
            strokeWidth={2}
            className={cn(
              "transition-transform duration-200",
              isCategoriesOpen && "rotate-180"
            )}
          />
          {(isCategoriesOpen || isCategoryActive) && (
            <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-primary" />
          )}
        </button>
      </nav>

      <div className="flex md:hidden items-center">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <CategoryMegaMenu
        isOpen={isCategoriesOpen}
        onClose={() => setIsCategoriesOpen(false)}
        triggerRef={categoriesTriggerRef}
      />

      {isMobileMenuOpen && (
        <div className="border-t border-border bg-background px-5 py-4 md:hidden absolute top-full left-0 right-0 z-50 shadow-lg">
          <nav className="flex flex-col gap-1">
            {MAIN_LINKS.map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex h-11 items-center rounded-xl px-4 text-[15px]",
                    active
                      ? "bg-accent-soft font-semibold text-accent-text"
                      : "font-medium text-muted-foreground hover:bg-muted"
                  )}
                >
                  {label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setIsCategoriesOpen((prev) => !prev);
                setIsMobileMenuOpen(false);
              }}
              className={cn(
                "flex h-11 items-center justify-between rounded-xl px-4 text-[15px]",
                isCategoriesOpen || isCategoryActive
                  ? "bg-accent-soft font-semibold text-accent-text"
                  : "font-medium text-muted-foreground hover:bg-muted"
              )}
            >
              <span>Categories</span>
              <ChevronDown
                size={17}
                className={cn(
                  "transition-transform",
                  isCategoriesOpen && "rotate-180"
                )}
              />
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
