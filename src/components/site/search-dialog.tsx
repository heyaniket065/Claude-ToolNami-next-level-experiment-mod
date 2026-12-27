import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Coffee,
  CornerDownLeft,
  Gamepad2,
  Heart,
  Moon,
  Search,
  Shuffle,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  COMPLETE_TOOLS,
  getToolBySlug,
  searchTools,
  type CompleteTool,
  type ToolCategory,
} from "@/lib/complete-tools";
import { toWebpAsset, TOTAL_GAMES_COUNT, TOTAL_TOOLS_COUNT } from "@/lib/site-metrics";
import { GAMES_CATALOG, type GameDefinition } from "@/lib/games-data";
import { useLanguage } from "@/lib/i18n";
import { openSupportDialog } from "@/lib/support-config";
import { toggleThemeWithRipple } from "./theme-toggle";
import { useRecentAndSavedTools } from "@/hooks/use-recent-tools";

type PaletteFilter = ToolCategory | "all" | "games";

const QUICK_CATEGORY_IDS: PaletteFilter[] = [
  "all",
  "games",
  "pdf",
  "image",
  "developer",
  "calculator",
  "text",
  "seo",
  "ai",
  "utility",
];

type PaletteItem = { kind: "tool"; tool: CompleteTool } | { kind: "game"; game: GameDefinition };

export function SearchDialog({
  triggerMode = "default",
}: {
  triggerMode?: "default" | "desktop" | "none";
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [catFilter, setCatFilter] = useState<PaletteFilter>("all");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const { recentSlugs, savedSlugs } = useRecentAndSavedTools();
  const { t } = useLanguage();

  // Global Cmd+K / Ctrl+K shortcut & custom event for mobile bottom nav / header button
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const handleOpenSearch = () => setOpen(true);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("toolnami:open-search", handleOpenSearch);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("toolnami:open-search", handleOpenSearch);
    };
  }, []);

  const results = useMemo<PaletteItem[]>(() => {
    const q = value.trim().toLowerCase();

    if (catFilter === "games") {
      const matched = GAMES_CATALOG.filter(
        (g) =>
          !q ||
          g.title.toLowerCase().includes(q) ||
          g.tagline.toLowerCase().includes(q) ||
          g.categoryLabel.toLowerCase().includes(q),
      ).slice(0, 12);
      return matched.map((game) => ({ kind: "game", game }));
    }

    const toolMatches = (
      !q && catFilter === "all"
        ? COMPLETE_TOOLS.slice(0, 6)
        : searchTools(value, catFilter).slice(0, 10)
    ).map<PaletteItem>((tool) => ({ kind: "tool", tool }));

    if (catFilter === "all" && q) {
      const gameMatches = GAMES_CATALOG.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.tagline.toLowerCase().includes(q) ||
          g.categoryLabel.toLowerCase().includes(q),
      )
        .slice(0, 4)
        .map<PaletteItem>((game) => ({ kind: "game", game }));
      return [...toolMatches, ...gameMatches].slice(0, 12);
    }

    return toolMatches;
  }, [value, catFilter]);

  const recentTools = useMemo(() => {
    return recentSlugs
      .map((s) => getToolBySlug(s))
      .filter((item): item is CompleteTool => Boolean(item))
      .slice(0, 4);
  }, [recentSlugs]);

  const savedTools = useMemo(() => {
    return savedSlugs
      .map((s) => getToolBySlug(s))
      .filter((item): item is CompleteTool => Boolean(item))
      .slice(0, 4);
  }, [savedSlugs]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [value, catFilter]);

  const launchItem = (item: PaletteItem) => {
    setOpen(false);
    setValue("");
    if (item.kind === "tool") {
      navigate({ to: `/tools/${item.tool.slug}` });
    } else {
      navigate({ to: "/games" });
    }
  };

  const launchTool = (slug: string) => {
    setOpen(false);
    setValue("");
    navigate({ to: `/tools/${slug}` });
  };

  const launchRandomTool = () => {
    const random = COMPLETE_TOOLS[Math.floor(Math.random() * COMPLETE_TOOLS.length)];
    if (random) launchTool(random.slug);
  };

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const next = isDark ? "light" : "dark";
    setOpen(false);
    toggleThemeWithRipple(next, window.innerWidth / 2, window.innerHeight / 2, () => {});
  };

  const goDirectorySearch = (q: string) => {
    setOpen(false);
    setValue("");
    navigate({ to: "/tools", search: { q: q || undefined, page: 1 } });
  };

  return (
    <>
      {triggerMode !== "none" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`${t.nav.search} (Cmd+K)`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <Search className="size-4 text-primary" aria-hidden="true" />
          <span className="hidden text-sm font-medium xl:inline">{t.nav.search}</span>
          <kbd className="hidden items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground xl:inline-flex">
            ⌘K
          </kbd>
        </button>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          hideCloseButton
          data-testid="command-palette"
          className="ocean-glass flex flex-col gap-0 overflow-hidden p-0 shadow-lift top-0 left-0 right-0 translate-x-0 translate-y-0 w-screen max-w-none max-h-[calc(100dvh-1rem)] rounded-t-none rounded-b-[24px] border-x-0 border-t-0 border-white/50 bg-white/92 dark:border-sky-300/20 dark:bg-[oklch(0.205_0.052_252/0.94)] sm:top-[50%] sm:left-[50%] sm:right-auto sm:w-[calc(100%-2rem)] sm:max-w-2xl sm:max-h-[85vh] sm:translate-x-[-50%] sm:translate-y-[-50%] sm:rounded-[24px] sm:border"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>{t.searchPalette.title}</DialogTitle>
          </DialogHeader>

          {/* Clean Glass Search Input Header (no harsh middle divider line) */}
          <div className="min-w-0 shrink-0 px-3 pt-3 pb-2 sm:px-4 sm:pt-4 sm:pb-3">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl border border-input bg-white/80 px-3 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-ring/30 dark:bg-white/[0.06]">
                <Search className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <input
                  autoFocus
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setSelectedIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setSelectedIndex((i) => Math.max(0, i - 1));
                    } else if (e.key === "Enter") {
                      e.preventDefault();
                      const picked = results[selectedIndex];
                      if (picked) {
                        launchItem(picked);
                      } else if (value.trim()) {
                        goDirectorySearch(value.trim());
                      }
                    }
                  }}
                  placeholder={t.searchPalette.placeholder}
                  className="min-h-[44px] w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground"
                />
                {value ? (
                  <button
                    type="button"
                    onClick={() => setValue("")}
                    className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                    aria-label={t.common.clearSearch}
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                ) : (
                  <kbd className="hidden shrink-0 items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground sm:inline-flex">
                    Esc
                  </kbd>
                )}
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.common.close}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-white/70 text-foreground transition-colors hover:bg-muted hover:text-primary active:scale-95 dark:bg-white/[0.06] cursor-pointer"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Category Filter Bar */}
            <div className="no-scrollbar mt-3 flex min-w-0 items-center gap-1.5 overflow-x-auto pb-1">
              {QUICK_CATEGORY_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCatFilter(id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    catFilter === id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {t.searchPalette.catLabels[id] ?? id}
                </button>
              ))}
            </div>
          </div>

          {/* Results Body */}
          <div className="min-h-0 min-w-0 flex-1 space-y-4 overflow-y-auto px-3 pt-1 pb-4 sm:px-4 sm:pb-5">
            {/* Quick Actions Row */}
            {!value.trim() && catFilter === "all" ? (
              <div className="min-w-0">
                <div className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  {t.searchPalette.quickActions}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate({ to: "/games" });
                    }}
                    className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl border border-border bg-card/85 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
                  >
                    <Gamepad2 className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{t.searchPalette.gamesAction}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openSupportDialog();
                    }}
                    className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl border border-amber-300/60 bg-accent-soft px-3 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:border-amber-400 cursor-pointer"
                  >
                    <Coffee
                      className="size-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">{t.searchPalette.supportAction}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl border border-border bg-card/85 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
                  >
                    <Sun className="size-3.5 shrink-0 dark:hidden text-amber-500" />
                    <Moon className="hidden size-3.5 shrink-0 dark:inline text-sky-400" />
                    <span className="truncate">{t.searchPalette.themeAction}</span>
                  </button>
                  <button
                    type="button"
                    onClick={launchRandomTool}
                    className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl border border-border bg-card/85 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
                  >
                    <Shuffle className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{t.searchPalette.surpriseAction}</span>
                  </button>
                </div>
              </div>
            ) : null}

            {/* Saved & Recent */}
            {!value.trim() && catFilter === "all" && savedTools.length > 0 ? (
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-rose-500">
                  <Heart className="size-3 fill-rose-500" aria-hidden="true" />{" "}
                  {t.searchPalette.savedBookmarks}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {savedTools.map((tool) => (
                    <button
                      key={`saved-${tool.slug}`}
                      type="button"
                      onClick={() => launchTool(tool.slug)}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card/65 p-2 text-left transition-all hover:border-primary/40 hover:bg-primary-soft/40 cursor-pointer"
                    >
                      <img
                        src={toWebpAsset(tool.image)}
                        alt={tool.title}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-14 shrink-0 rounded-lg border border-border/50 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-bold text-foreground">
                          {tool.title}
                        </div>
                        <div className="truncate text-[11px] text-muted-foreground">
                          {t.categories[tool.category] || tool.categoryLabel}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {!value.trim() && catFilter === "all" && recentTools.length > 0 ? (
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  <Clock className="size-3 text-primary" aria-hidden="true" />{" "}
                  {t.searchPalette.recentlyUsed}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {recentTools.map((tool) => (
                    <button
                      key={`recent-${tool.slug}`}
                      type="button"
                      onClick={() => launchTool(tool.slug)}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card/65 p-2 text-left transition-all hover:border-primary/40 hover:bg-primary-soft/40 cursor-pointer"
                    >
                      <img
                        src={toWebpAsset(tool.image)}
                        alt={tool.title}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-14 shrink-0 rounded-lg border border-border/50 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-bold text-foreground">
                          {tool.title}
                        </div>
                        <div className="truncate text-[11px] text-muted-foreground">
                          {t.categories[tool.category] || tool.categoryLabel}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Matching Tools & Games */}
            <div className="min-w-0">
              <div className="mb-2 flex items-center justify-between gap-2 px-1">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  <Sparkles className="size-3 text-accent" aria-hidden="true" />
                  {catFilter === "games"
                    ? t.searchPalette.arcadeGames
                    : value.trim() || catFilter !== "all"
                      ? t.searchPalette.matchingResults
                      : t.searchPalette.popularTools}
                </span>
                <span className="hidden text-[11px] text-muted-foreground sm:inline">
                  {t.searchPalette.keyboardHint}
                </span>
              </div>

              {results.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-6 text-center sm:p-8">
                  <p className="text-sm font-semibold text-foreground">
                    {t.searchPalette.noDirectMatches.replace("{query}", value)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t.searchPalette.noMatchHint}
                  </p>
                  <button
                    type="button"
                    onClick={() => goDirectorySearch("")}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground cursor-pointer"
                  >
                    {t.searchPalette.browseDirectory} <ArrowRight className="size-3.5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {results.map((item, idx) => {
                    const active = idx === selectedIndex;
                    if (item.kind === "game") {
                      const g = item.game;
                      return (
                        <button
                          key={`game-${g.slug}`}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => launchItem(item)}
                          className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                            active
                              ? "border-primary/50 bg-primary-soft/60 shadow-sm"
                              : "border-transparent hover:border-border hover:bg-muted/40"
                          }`}
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-3">
                            <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded-lg border border-amber-300/60 bg-accent text-accent-foreground">
                              <Gamepad2 className="size-5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-sm font-bold text-foreground">
                                  {g.title}
                                </span>
                                <span className="shrink-0 rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                                  {t.searchPalette.gameTag}
                                </span>
                              </div>
                              <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                                {g.tagline}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-primary">
                            <span className="hidden sm:inline">{t.common.play}</span>
                            <CornerDownLeft className="size-3.5" aria-hidden="true" />
                          </div>
                        </button>
                      );
                    }

                    const tool = item.tool;
                    return (
                      <button
                        key={`tool-${tool.slug}`}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => launchItem(item)}
                        className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? "border-primary/50 bg-primary-soft/60 shadow-sm"
                            : "border-transparent hover:border-border hover:bg-muted/40"
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <img
                            src={toWebpAsset(tool.image)}
                            alt={tool.title}
                            loading="lazy"
                            decoding="async"
                            className="h-11 w-14 shrink-0 rounded-lg border border-border/60 object-cover sm:w-16"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-sm font-bold text-foreground">
                                {tool.title}
                              </span>
                              <span className="hidden shrink-0 text-[11px] text-muted-foreground sm:inline">
                                · {t.categories[tool.category] || tool.categoryLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                              {tool.summary}
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-primary">
                          <span className="hidden sm:inline">{t.common.open}</span>
                          <CornerDownLeft className="size-3.5" aria-hidden="true" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="flex min-w-0 shrink-0 flex-wrap items-center justify-between gap-2 bg-muted/35 px-4 py-2.5 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate({ to: "/games" });
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-primary hover:underline cursor-pointer"
            >
              <Gamepad2 className="size-3.5" aria-hidden="true" /> {t.searchPalette.openArcade}
            </button>
            <button
              type="button"
              onClick={() => goDirectorySearch(value.trim())}
              className="inline-flex min-h-[36px] items-center gap-1 font-medium hover:text-foreground cursor-pointer"
            >
              {t.searchPalette.viewAllTools} <ArrowRight className="size-3" aria-hidden="true" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
