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

  const linkClass = (active: boolean) =>
    `relative flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-2xl px-2 py-1.5 text-[11px] leading-none font-semibold transition-all duration-200 active:scale-95 ${
      active
        ? "bg-primary/12 text-primary dark:bg-primary/20"
        : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div
      className="pointer-events-none fixed right-0 bottom-0 left-0 z-40 px-3 pt-2 lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))" }}
    >
      <nav
        aria-label="Mobile bottom navigation"
        data-testid="mobile-bottom-nav"
        className="ocean-dock pointer-events-auto mx-auto grid h-[64px] max-w-md grid-cols-4 items-center gap-1 rounded-[26px] px-1.5"
      >
        <Link to="/" aria-current={isHome ? "page" : undefined} className={linkClass(isHome)}>
          <Home
            className={`size-[19px] transition-transform duration-200 ${
              isHome ? "scale-105 stroke-[2.4]" : ""
            }`}
            aria-hidden="true"
          />
          <span className="truncate">{t.nav.home}</span>
        </Link>

        <Link
          to="/tools"
          search={{ page: 1 }}
          aria-current={isTools ? "page" : undefined}
          className={linkClass(isTools)}
        >
          <LayoutGrid
            className={`size-[19px] transition-transform duration-200 ${
              isTools ? "scale-105 stroke-[2.4]" : ""
            }`}
            aria-hidden="true"
          />
          <span className="truncate">{t.nav.tools}</span>
        </Link>

        <Link
          to="/games"
          aria-current={isGames ? "page" : undefined}
          className={linkClass(isGames)}
        >
          <Gamepad2
            className={`size-[19px] transition-transform duration-200 ${
              isGames ? "scale-105 stroke-[2.4]" : ""
            }`}
            aria-hidden="true"
          />
          <span className="truncate">{t.nav.games}</span>
        </Link>

        <button
          type="button"
          onClick={openGlobalSearch}
          className={`${linkClass(false)} cursor-pointer`}
        >
          <Search className="size-[19px]" aria-hidden="true" />
          <span className="truncate">{t.nav.search}</span>
        </button>
      </nav>
    </div>
  );
}
