import { Link } from "@tanstack/react-router";
import { Download, Menu, Search as SearchIcon, Smartphone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { openGlobalSearch } from "./mobile-bottom-nav";
import { PWAInstallButton } from "./pwa-install-button";
import { ScrollProgressBar } from "./scroll-progress-and-top";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";
import { APK_DOWNLOAD_URL, APK_FILENAME, APK_VERSION } from "@/lib/app-download";
import { useLanguage } from "@/lib/i18n";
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navItems = [
    { label: t.nav.home, to: "/" as const, exact: true },
    { label: t.nav.tools, to: "/tools" as const, exact: false },
    { label: t.nav.games, to: "/games" as const, exact: false },
    { label: t.nav.about, to: "/about" as const, exact: false },
    { label: t.nav.contact, to: "/contact" as const, exact: false },
  ];

  return (
    <>
      {/* Spacer matching fixed header height so content never hides underneath */}
      <div className="h-16 w-full shrink-0" aria-hidden="true" />
      <header
        className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-200 ${
          scrolled || open
            ? "ocean-glass border-b border-border/80 shadow-soft"
            : "border-b border-transparent bg-background/72 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Brand Logo */}
          <Logo className="shrink-0" />

          {/* Center Desktop Navigation Pill (>= 1024px) */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-border/75 bg-card/75 p-1 shadow-soft backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={item.exact ? { exact: true } : undefined}
                activeProps={{
                  className: "bg-primary-soft text-primary font-semibold shadow-sm",
                }}
                className="inline-flex min-h-[38px] items-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary-soft/60 hover:text-foreground whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Controls (>= 1024px) */}
          <div className="hidden items-center gap-2 lg:flex shrink-0">
            <button
              type="button"
              onClick={openGlobalSearch}
              aria-label={t.nav.search}
              title={`${t.nav.search} (Ctrl+K / ⌘K)`}
              className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center gap-2 rounded-full border border-border bg-card/85 px-3 text-sm font-medium text-foreground backdrop-blur-md transition-all hover:border-primary/45 hover:text-primary active:scale-[0.98] cursor-pointer"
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

          {/* Mobile / Tablet (< 1024px): Logo + Search + Theme + Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <button
              type="button"
              onClick={openGlobalSearch}
              aria-label={t.nav.search}
              className="inline-flex size-10 sm:size-11 items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:text-primary active:scale-95 cursor-pointer"
            >
              <SearchIcon className="size-[18px]" aria-hidden="true" />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t.nav.closeMenu : t.nav.menu}
              aria-expanded={open}
              className="inline-flex size-10 sm:size-11 items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:text-primary active:scale-95 cursor-pointer"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <ScrollProgressBar />
      </header>

      {/* Mobile Glass Drawer with Dim Backdrop (< 1024px) — sibling outside header containing block */}
      {open ? (
        <>
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-x-0 top-16 bottom-0 z-40 touch-none bg-slate-950/35 backdrop-blur-[3px] lg:hidden"
          />
          <div className="drawer-slide ocean-glass fixed inset-x-0 top-16 z-50 border-t border-border shadow-lift lg:hidden">
            <nav
              className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-6xl flex-col gap-2 overflow-y-auto overscroll-contain px-4 py-5 pb-28"
              aria-label="Mobile menu"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3.5">
                <LanguageSwitcher compact />
                <UserMenu />
              </div>

              {/* Prominent Android APK Download Card inside mobile menu */}
              <a
                href={APK_DOWNLOAD_URL}
                download={APK_FILENAME}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-primary-soft/80 px-4 py-3.5 text-left transition-colors active:scale-[0.99]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
                    <Smartphone className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">
                      {t.appDownload.downloadBtn}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      Android APK · v{APK_VERSION}
                    </p>
                  </div>
                </div>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Download className="size-4" aria-hidden="true" />
                </span>
              </a>

              <div className="mt-1 grid grid-cols-2 gap-1.5">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={item.exact ? { exact: true } : undefined}
                    activeProps={{ className: "bg-primary-soft text-primary font-semibold" }}
                    className="flex min-h-[46px] items-center rounded-2xl border border-transparent px-4 text-sm font-medium text-foreground transition-colors hover:bg-primary-soft/70"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/support"
                  onClick={() => setOpen(false)}
                  className="flex min-h-[46px] items-center rounded-2xl border border-transparent px-4 text-sm font-medium text-foreground transition-colors hover:bg-primary-soft/70"
                >
                  {t.nav.support}
                </Link>
              </div>

              <div className="mt-2 border-t border-border/70 pt-4">
                <p className="px-1 pb-2.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                  {t.nav.categories}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DEFAULT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to="/tools"
                      search={{ category: cat.slug, page: 1 }}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-2xl border border-border bg-card/90 px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <span className="truncate">{t.categories[cat.id] || cat.name}</span>
                      <span className="ml-2 text-xs tabular-nums text-muted-foreground">
                        {CATEGORY_TOOL_COUNTS[cat.id] ?? 0}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-2">
                <PWAInstallButton className="w-full" />
                <Link
                  to="/tools"
                  search={{ page: 1 }}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform duration-150 active:scale-[0.98]"
                >
                  {t.hero.exploreCta}
                </Link>
              </div>
            </nav>
          </div>
        </>
      ) : null}
    </>
  );
}
