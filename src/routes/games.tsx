import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Gamepad2, Search, Trophy, Clock, Volume2, VolumeX, X, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { GameCard } from "@/components/games/game-card";
import { GamePlayModal } from "@/components/games/game-play-modal";
import { GameCover } from "@/components/games/game-cover";
import {
  GAMES_CATALOG,
  GAME_CATEGORIES,
  getCategoryCounts,
  getGameBySlug,
  type GameCategory,
  type GameDefinition,
} from "@/lib/games-data";
import { useGamesStorage } from "@/hooks/use-games-storage";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "ToolNami Arcade — 24+ Free Browser Games" },
      {
        name: "description",
        content:
          "Play all 24 crisp, client-side browser games on ToolNami Arcade: Mini Chess, Ludo, Neon Serpent, Block Breaker, Flappy Cloud, Space Defender, Sudoku, Minesweeper, Memory Pulse, Math Blitz, and more.",
      },
      { property: "og:site_name", content: "ToolNami" },
      { property: "og:title", content: "ToolNami Arcade — 24+ Free Browser Games" },
      {
        property: "og:description",
        content:
          "Instant board, arcade, puzzle, and reflex games right in your browser — zero downloads, LocalStorage high scores, and mobile touch controls.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://toolnami.ai.studio/games" },
    ],
    links: [{ rel: "canonical", href: "https://toolnami.ai.studio/games" }],
  }),
  component: GamesArcadePage,
});

function GamesArcadePage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<GameCategory>("all");
  const [query, setQuery] = useState("");
  const [activeGame, setActiveGame] = useState<GameDefinition | null>(null);

  const {
    hydrated,
    stats,
    recentSlugs,
    soundEnabled,
    waitlist,
    recordPlay,
    recordWin,
    recordScore,
    toggleSound,
    toggleWaitlist,
  } = useGamesStorage();

  const counts = useMemo(() => getCategoryCounts(), []);

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAMES_CATALOG.filter((g) => {
      if (category !== "all" && g.category !== category) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const playableGames = useMemo(() => filteredGames.filter((g) => g.playable), [filteredGames]);
  const upcomingGames = useMemo(() => filteredGames.filter((g) => !g.playable), [filteredGames]);

  // Top scores across all games for the horizontal bar
  const bestScoresList = useMemo(() => {
    if (!hydrated) return [];
    return GAMES_CATALOG.filter((g) => {
      const s = stats[g.slug];
      if (!s) return false;
      return g.scoreLabel === "Wins" ? s.wins > 0 : s.bestScore > 0;
    })
      .map((g) => {
        const s = stats[g.slug]!;
        return {
          game: g,
          value: g.scoreLabel === "Wins" ? s.wins : s.bestScore,
          lastPlayedAt: s.lastPlayedAt ?? 0,
        };
      })
      .sort((a, b) => {
        if (b.lastPlayedAt !== a.lastPlayedAt) return b.lastPlayedAt - a.lastPlayedAt;
        if (a.game.scoreOrder === "asc" && b.game.scoreOrder === "asc") return a.value - b.value;
        return b.value - a.value;
      })
      .slice(0, 6);
  }, [hydrated, stats]);

  const recentGames = useMemo(() => {
    if (!hydrated) return [];
    return recentSlugs
      .map((slug) => getGameBySlug(slug))
      .filter((g): g is GameDefinition => Boolean(g))
      .slice(0, 6);
  }, [hydrated, recentSlugs]);

  const totalWins = useMemo(() => {
    if (!hydrated) return 0;
    return Object.values(stats).reduce((sum, entry) => sum + (entry?.wins ?? 0), 0);
  }, [hydrated, stats]);

  const totalPlays = useMemo(() => {
    if (!hydrated) return 0;
    return Object.values(stats).reduce((sum, entry) => sum + (entry?.plays ?? 0), 0);
  }, [hydrated, stats]);

  return (
    <div className="page-enter">
      {/* Arcade Hero */}
      <section className="surface-hero border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-accent px-3.5 py-1.5 text-xs font-bold text-accent-foreground shadow-soft">
              <Gamepad2 className="size-3.5" aria-hidden="true" /> {t.gamesPage.badge}
            </span>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mx-auto mt-4 max-w-3xl text-3xl leading-[1.08] font-bold text-balance sm:mt-5 sm:text-5xl">
              {t.gamesPage.titleStart}
              <span className="text-gradient-brand">{t.gamesPage.titleHighlight}</span>
            </h1>
          </Reveal>

          <Reveal delay={110}>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
              {t.gamesPage.subtitle}
            </p>
          </Reveal>

          {/* Search Bar + Sound Switch */}
          <Reveal delay={160}>
            <div className="mx-auto mt-6 flex w-full max-w-2xl flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-3">
              <div className="ocean-search-glass flex flex-1 items-center gap-2 rounded-full p-1.5 pl-4 sm:p-2 sm:pl-5">
                <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.gamesPage.searchPlaceholder}
                  aria-label={t.gamesPage.searchPlaceholder}
                  className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground sm:text-base"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={t.common.clearSearch}
                    className="mr-1 rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <button
                type="button"
                onClick={toggleSound}
                className={`ocean-glass inline-flex h-12 items-center justify-center gap-2 rounded-full border px-5 text-xs font-semibold shadow-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:h-14 ${
                  soundEnabled
                    ? "border-primary/35 text-primary"
                    : "border-border text-muted-foreground"
                }`}
              >
                {soundEnabled ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
                <span>{soundEnabled ? t.gamesPage.soundOn : t.gamesPage.soundOff}</span>
              </button>
            </div>
          </Reveal>

          {/* Category Filter Pills — horizontal swipe on mobile */}
          <Reveal delay={200}>
            <div
              role="tablist"
              aria-label="Filter games by category"
              className="no-scrollbar scroll-fade-x mx-auto mt-6 flex items-center justify-start gap-2 overflow-x-auto pb-1 pr-6 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pr-0 sm:[mask-image:none]"
            >
              {GAME_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                const count = counts[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer sm:text-sm ${
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-soft"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    <span>{t.gamesPage.catLabels[cat.id] || cat.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? "text-primary-foreground/85" : "text-muted-foreground"
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Horizontal Bar: Your Best Scores & Recently Played */}
      <section className="border-b border-border bg-card/50">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-2">
          {/* Your Best Scores */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
                <Trophy className="size-4 text-amber-500" />
                <span>{t.gamesPage.bestScores}</span>
              </h2>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {totalWins} {t.gamesPage.winsLabel} · {totalPlays} {t.gamesPage.matchesLabel}
              </span>
            </div>

            {bestScoresList.length > 0 ? (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {bestScoresList.map(({ game, value }) => (
                  <button
                    key={game.slug}
                    type="button"
                    onClick={() => setActiveGame(game)}
                    className="flex shrink-0 items-center gap-2.5 rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-accent-soft/60 px-3 py-2 text-left transition-colors hover:border-amber-400 cursor-pointer"
                  >
                    <div className="size-9 overflow-hidden rounded-lg border border-border bg-card shrink-0">
                      <GameCover slug={game.slug} title={game.title} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-foreground">{game.title}</div>
                      <div className="font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
                        {game.scoreLabel === "Wins"
                          ? t.gamesPage.winsScore
                          : t.gamesPage.scoreLabel}
                        : {value}
                        {game.scoreUnit ? ` ${game.scoreUnit}` : ""}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-xl border border-dashed border-border bg-background/60 px-4 py-3 text-xs text-muted-foreground">
                <span>{t.gamesPage.firstMatchHint}</span>
                <button
                  type="button"
                  onClick={() => {
                    const first = GAMES_CATALOG[0];
                    if (first) setActiveGame(first);
                  }}
                  className="ml-3 shrink-0 font-semibold text-primary hover:underline cursor-pointer"
                >
                  {t.gamesPage.playChess}
                </button>
              </div>
            )}
          </div>

          {/* Recently Played */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
                <Clock className="size-4 text-primary" />
                <span>{t.gamesPage.recentlyPlayed}</span>
              </h2>
              <span className="text-xs text-muted-foreground">{t.gamesPage.quickResume}</span>
            </div>

            {recentGames.length > 0 ? (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {recentGames.map((g) => (
                  <button
                    key={g.slug}
                    type="button"
                    onClick={() => setActiveGame(g)}
                    className="flex shrink-0 items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2 text-left transition-colors hover:border-primary/40 cursor-pointer"
                  >
                    <div className="size-9 overflow-hidden rounded-lg border border-border shrink-0">
                      <GameCover slug={g.slug} title={g.title} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-foreground">{g.title}</div>
                      <div className="flex items-center gap-1 text-[11px] font-medium text-primary">
                        <span>{t.gamesPage.resume}</span>
                        <ArrowUpRight className="size-3" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {GAMES_CATALOG.slice(0, 4).map((g) => (
                  <button
                    key={g.slug}
                    type="button"
                    onClick={() => setActiveGame(g)}
                    className="flex shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
                  >
                    <span>{g.title}</span>
                    <ArrowUpRight className="size-3.5 text-primary" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full 24-Game Playable Arcade Grid */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-accent-foreground">
              {t.gamesPage.allGamesBadge}
            </span>
            <h2 className="mt-2.5 text-2xl font-bold text-foreground sm:text-3xl">
              {t.gamesPage.sectionTitle}
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {t.gamesPage.showingPlayable.replace("{count}", String(playableGames.length))}
          </span>
        </div>

        {playableGames.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {playableGames.map((game) => (
              <GameCard
                key={game.slug}
                game={game}
                stat={stats[game.slug]}
                hydrated={hydrated}
                onPlay={setActiveGame}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
            {t.gamesPage.noGamesMatch}
          </div>
        )}
      </section>

      {/* Upcoming Roadmap Batch 3 */}
      {upcomingGames.length > 0 ? (
        <section className="border-t border-border bg-card/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                  {t.gamesPage.comingNextTitle}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.gamesPage.comingNextSubtitle}
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {t.gamesPage.queuedLabel.replace("{count}", String(upcomingGames.length))}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {upcomingGames.map((game) => (
                <GameCard
                  key={game.slug}
                  game={game}
                  stat={stats[game.slug]}
                  hydrated={hydrated}
                  onPlay={setActiveGame}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Full-Screen Modal Play View */}
      {activeGame ? (
        <GamePlayModal
          game={activeGame}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onClose={() => setActiveGame(null)}
          onRecordWin={recordWin}
          onRecordScore={recordScore}
          onRecordPlay={recordPlay}
          isNotified={waitlist.includes(activeGame.slug)}
          onToggleNotify={toggleWaitlist}
        />
      ) : null}
    </div>
  );
}
