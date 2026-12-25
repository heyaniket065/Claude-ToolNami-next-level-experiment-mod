import { Link } from "@tanstack/react-router";
import { Menu, Search as SearchIcon, X } from "lucide-react";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { openGlobalSearch } from "./mobile-bottom-nav";
import { PWAInstallButton } from "./pwa-install-button";
import { ScrollProgressBar } from "./scroll-progress-and-top";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";
import { useLanguage } from "@/lib/i18n";
import { TOTAL_TOOLS_COUNT } from "@/lib/site-metrics";
import { CATEGORY_TOOL_COUNTS, DEFAULT_CATEGORIES } from "@/lib/tools-data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navItems = [
    { label: t.nav.home, to: "/" as const, exact: true },
    { label: t.nav.tools, to: "/tools" as const, exact: false },
    { label: t.nav.games, to: "/games" as const, exact: false },
    { label: t.nav.about, to: "/about" as const, exact: false },
    { label: t.nav.contact, to: "/contact" as const, exact: false },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "ocean-glass border-b border-border/80 shadow-soft"
          : "border-b border-transparent bg-background/72 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Brand Logo */}
        <Logo className="shrink-0" />

        {/* Desktop (>= 1024px): Clean minimal sticky glass bar — Search (⌘K), Language, Theme, Sign in */}
        <div className="hidden items-center gap-2.5 lg:flex shrink-0">
          <button
            type="button"
            onClick={openGlobalSearch}
            aria-label={t.nav.search}
            title={`${t.nav.search} (Ctrl+K / ⌘K)`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-border bg-card/85 px-3.5 text-sm font-medium text-foreground backdrop-blur-md transition-all hover:border-primary/45 hover:text-primary active:scale-[0.98] cursor-pointer"
          >
            <SearchIcon className="size-4" aria-hidden="true" />
            <kbd className="hidden rounded-md border border-border/80 bg-muted/60 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground xl:inline-flex">
              ⌘K
            </kbd>
          </button>
          <LanguageSwitcher />
          <ThemeToggle />
          <UserMenu />
        </div>

        {/* Mobile / Tablet (< 1024px): Strictly Logo, Search icon, and Hamburger */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={openGlobalSearch}
            aria-label={t.nav.search}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98] cursor-pointer"
          >
            <SearchIcon className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={open}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98] cursor-pointer"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (< 1024px) */}
      {open ? (
        <div className="ocean-glass border-t border-border lg:hidden">
          <nav
            className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-6xl flex-col gap-2 overflow-y-auto px-4 py-5 pb-24"
            aria-label="Mobile menu"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
              <LanguageSwitcher compact />
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <UserMenu />
              </div>
            </div>

            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={item.exact ? { exact: true } : undefined}
                activeProps={{ className: "bg-primary-soft text-primary font-semibold" }}
                className="flex min-h-[48px] items-center rounded-2xl px-4 text-base font-medium text-foreground transition-colors hover:bg-primary-soft"
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/support"
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center rounded-2xl px-4 text-base font-medium text-foreground transition-colors hover:bg-primary-soft"
            >
              {t.nav.support}
            </Link>

            <div className="mt-2 border-t border-border/70 pt-4">
              <p className="px-2 pb-2 text-sm font-semibold text-muted-foreground">
                {t.nav.categories}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DEFAULT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to="/tools"
                    search={{ category: cat.slug, page: 1 }}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-2xl border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <span className="truncate">{t.categories[cat.id] || cat.name}</span>
                    <span className="ml-2 text-xs tabular-nums text-muted-foreground">
                      {CATEGORY_TOOL_COUNTS[cat.id] ?? 0}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <PWAInstallButton className="w-full" />
              <Link
                to="/tools"
                search={{ page: 1 }}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-primary px-5 text-base font-semibold text-primary-foreground shadow-soft transition-transform duration-150 active:scale-[0.98]"
              >
                {t.hero.exploreCta} ({TOTAL_TOOLS_COUNT})
              </Link>
            </div>
          </nav>
        </div>
      ) : null}

      <ScrollProgressBar />
    </header>
  );
}
