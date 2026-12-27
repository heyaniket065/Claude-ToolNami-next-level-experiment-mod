import { Trophy, Clock } from "lucide-react";
import { GAME_CATEGORIES, type GameDefinition } from "@/lib/games-data";
import { useLanguage } from "@/lib/i18n";
import type { GameStatEntry } from "@/hooks/use-games-storage";
import { GameCover } from "./game-cover";

interface GameCardProps {
  game: GameDefinition;
  stat?: GameStatEntry;
  hydrated: boolean;
  onPlay: (game: GameDefinition) => void;
}

export function GameCard({ game, stat, hydrated, onPlay }: GameCardProps) {
  const { t } = useLanguage();
  const catMeta = GAME_CATEGORIES.find((c) => c.id === game.category);
  const badgeValue =
    hydrated && stat ? (game.scoreLabel === "Wins" ? stat.wins : stat.bestScore) : 0;
  const catLabel = t.gamesPage.catLabels[game.category] || game.categoryLabel;
  const scoreTitle = game.scoreLabel === "Wins" ? t.gamesPage.winsScore : t.gamesPage.scoreLabel;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border bg-card text-left shadow-soft transition-all duration-300 ${
        game.playable
          ? "border-border hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lift active:scale-[0.98]"
          : "border-border/80 hover:border-primary/30 active:scale-[0.98]"
      }`}
    >
      <button
        type="button"
        onClick={() => onPlay(game)}
        aria-label={game.title}
        className="flex h-full w-full flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset cursor-pointer"
      >
        {/* Crisp Custom SVG Cover */}
        <div className="relative block w-full overflow-hidden">
          <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
            <GameCover slug={game.slug} title={game.title} />
          </div>
          {!game.playable ? (
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-border/80 bg-card/90 px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground backdrop-blur-sm">
              <Clock className="size-3" aria-hidden="true" />{" "}
              {t.gamesPage.batchLabel.replace("{batch}", String(game.batch))}
            </span>
          ) : null}
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
          {/* Category Pill + High Score/Wins Badge */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                catMeta?.pastelClass ?? "bg-primary-soft text-primary border-primary/20"
              }`}
            >
              {catLabel}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-bold text-accent-foreground tabular-nums">
              <Trophy className="size-3 text-amber-500" aria-hidden="true" />
              <span>
                {badgeValue > 0
                  ? `${scoreTitle}: ${badgeValue}${game.scoreUnit ? ` ${game.scoreUnit}` : ""}`
                  : game.scoreOrder === "asc"
                    ? `${scoreTitle}: —`
                    : `${scoreTitle}: 0`}
              </span>
            </span>
          </div>

          <h3 className="text-base font-bold tracking-tight text-card-foreground transition-colors group-hover:text-primary sm:text-lg">
            {game.title}
          </h3>

          <p className="line-clamp-2 text-sm text-muted-foreground">{game.tagline}</p>
        </div>
      </button>
    </article>
  );
}
