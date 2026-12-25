import { Link, useLocation } from "@tanstack/react-router";
import { Gamepad2, Home, LayoutGrid, Search } from "lucide-react";

import { useLanguage } from "@/lib/i18n";

export function openGlobalSearch() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("toolnami:open-search"));
  }
}

export function MobileBottomNav() {
  const location = useLocation();
  const pathname = location.pathname;
  const { t } = useLanguage();

  const isHome = pathname === "/";
  const isTools = pathname.startsWith("/tools");
  const isGames = pathname.startsWith("/games");

  return (
    <nav
      aria-label="Mobile bottom navigation"
      data-testid="mobile-bottom-nav"
      className="ocean-glass fixed right-0 bottom-0 left-0 z-40 border-t border-border bg-white/88 shadow-[0_-6px_24px_-10px_rgba(2,132,199,0.22)] pb-safe dark:bg-[oklch(0.19_0.048_254/0.9)] lg:hidden"
    >
      <div className="mx-auto grid h-[68px] max-w-lg grid-cols-4 items-center px-1">
        <Link
          to="/"
          aria-current={isHome ? "page" : undefined}
          className={`relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] leading-none font-semibold transition-colors ${
            isHome ? "text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Home className={`size-5 ${isHome ? "stroke-[2.4]" : ""}`} aria-hidden="true" />
          <span className="truncate">{t.nav.home}</span>
          <span
            aria-hidden="true"
            data-active-dot={isHome ? "true" : "false"}
            className={`size-1.5 rounded-full bg-primary transition-opacity ${
              isHome ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        <Link
          to="/tools"
          search={{ page: 1 }}
          aria-current={isTools ? "page" : undefined}
          className={`relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] leading-none font-semibold transition-colors ${
            isTools ? "text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <LayoutGrid className={`size-5 ${isTools ? "stroke-[2.4]" : ""}`} aria-hidden="true" />
          <span className="truncate">{t.nav.tools}</span>
          <span
            aria-hidden="true"
            data-active-dot={isTools ? "true" : "false"}
            className={`size-1.5 rounded-full bg-primary transition-opacity ${
              isTools ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        <Link
          to="/games"
          aria-current={isGames ? "page" : undefined}
          className={`relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] leading-none font-semibold transition-colors ${
            isGames ? "text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Gamepad2 className={`size-5 ${isGames ? "stroke-[2.4]" : ""}`} aria-hidden="true" />
          <span className="truncate">{t.nav.games}</span>
          <span
            aria-hidden="true"
            data-active-dot={isGames ? "true" : "false"}
            className={`size-1.5 rounded-full bg-primary transition-opacity ${
              isGames ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        <button
          type="button"
          onClick={openGlobalSearch}
          className="relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] leading-none font-semibold text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
        >
          <Search className="size-5" aria-hidden="true" />
          <span className="truncate">{t.nav.search}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full opacity-0" />
        </button>
      </div>
    </nav>
  );
}
