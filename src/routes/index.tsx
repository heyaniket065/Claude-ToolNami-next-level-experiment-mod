import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Calculator,
  Clock,
  Code2,
  FileText,
  Gamepad2,
  Heart,
  Image as ImageIcon,
  SearchCheck,
  Sparkles,
  Trash2,
  Type,
} from "lucide-react";
import { useMemo } from "react";

import { GameCover } from "@/components/games/game-cover";
import { CalmBottomBanner } from "@/components/site/calm-bottom-banner";
import { OceanWaveHero } from "@/components/site/ocean-wave-hero";
import { Reveal } from "@/components/site/reveal";
import { StatsStrip } from "@/components/site/stats-strip";
import { ToolCard } from "@/components/site/tool-card";
import { WhyToolNamiSection } from "@/components/site/why-toolnami-section";
import { useRecentAndSavedTools } from "@/hooks/use-recent-tools";
import { COMPLETE_TOOLS, getToolBySlug, type CompleteTool } from "@/lib/complete-tools";
import { GAMES_CATALOG } from "@/lib/games-data";
import { useLanguage } from "@/lib/i18n";
import {
  TOTAL_GAMES_COUNT,
  TOTAL_TOOLS_COUNT,
  getPopularBentoTools,
  toWebpAsset,
} from "@/lib/site-metrics";
import { type Tool } from "@/lib/tools-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `ToolNami — ${TOTAL_TOOLS_COUNT} Free Online Tools & ${TOTAL_GAMES_COUNT} Games` },
      {
        name: "description",
        content: `ToolNami is a calm, fast platform of ${TOTAL_TOOLS_COUNT} free online tools and ${TOTAL_GAMES_COUNT} browser games — PDF, image, text, SEO, calculators, and developer utilities.`,
      },
      { property: "og:site_name", content: "ToolNami" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://toolnami.ai.studio/" },
      {
        property: "og:title",
        content: `ToolNami — ${TOTAL_TOOLS_COUNT} Free Online Tools`,
      },
      {
        property: "og:description",
        content: `One calm, private workspace for ${TOTAL_TOOLS_COUNT} free browser tools and ${TOTAL_GAMES_COUNT} games.`,
      },
      { property: "og:image", content: "/assets/tools/3d-pdf-compressor.png" },
    ],
    links: [{ rel: "canonical", href: "https://toolnami.ai.studio/" }],
  }),
  component: Home,
});

function completeToTool(t: CompleteTool): Tool {
  return {
    id: t.slug,
    title: t.title,
    slug: t.slug,
    description: t.summary,
    thumbnail_url: t.image,
    category_id: t.category,
    featured: Boolean(t.isFeatured || t.badge?.tone === "featured"),
    unavailable: Boolean(t.isUnavailable),
    views: t.baseUses,
  };
}

const CATEGORY_CHIPS = [
  { id: "pdf", to: "/tools" as const, search: { category: "pdf", page: 1 }, Icon: FileText },
  { id: "image", to: "/tools" as const, search: { category: "image", page: 1 }, Icon: ImageIcon },
  { id: "text", to: "/tools" as const, search: { category: "text", page: 1 }, Icon: Type },
  {
    id: "developer",
    to: "/tools" as const,
    search: { category: "developer", page: 1 },
    Icon: Code2,
  },
  { id: "seo", to: "/tools" as const, search: { category: "seo", page: 1 }, Icon: SearchCheck },
  {
    id: "calculator",
    to: "/tools" as const,
    search: { category: "calculator", page: 1 },
    Icon: Calculator,
  },
  { id: "ai", to: "/tools" as const, search: { category: "ai", page: 1 }, Icon: Sparkles },
  { id: "games", to: "/games" as const, search: undefined, Icon: Gamepad2 },
];

function Home() {
  const { t } = useLanguage();
  const { recentSlugs, savedSlugs, clearRecentTools } = useRecentAndSavedTools();

  // Flagship Bento Grid: Xphantor Studio (large) + 4 popular small cards
  const bentoTools = useMemo(() => getPopularBentoTools().map(completeToTool), []);
  const heroBento = bentoTools[0];
  const sideBento = bentoTools.slice(1, 5);

  // Trending horizontal row: distinct set of popular tools
  const trendingTools = useMemo(() => {
    const flagshipSlugs = new Set(bentoTools.map((b) => b.slug));
    return COMPLETE_TOOLS.filter((tool) => !tool.isUnavailable && !flagshipSlugs.has(tool.slug))
      .slice(0, 10)
      .map(completeToTool);
  }, [bentoTools]);

  // 4 playable games preview
  const previewGames = useMemo(() => {
    return GAMES_CATALOG.filter((g) => g.playable).slice(0, 4);
  }, []);

  const recentTools = useMemo(() => {
    return recentSlugs
      .map((s) => getToolBySlug(s))
      .filter((item): item is CompleteTool => Boolean(item))
      .slice(0, 6);
  }, [recentSlugs]);

  const savedTools = useMemo(() => {
    return savedSlugs
      .map((s) => getToolBySlug(s))
      .filter((item): item is CompleteTool => Boolean(item))
      .slice(0, 6);
  }, [savedSlugs]);

  return (
    <div className="w-full overflow-x-clip">
      {/* 2. Hero (3 blue SVG waves, yellow sun, headline, search, yellow Explore All Tools, Surprise Me) */}
      <OceanWaveHero />

      {/* 3. Animated Stats Strip (102 Tools, 24 Games, 100% Free, No Upload) */}
      <StatsStrip />

      {/* 4. Horizontally Scrollable Category Chips (PDF, Image, Text, Developer, SEO, Calculators, AI, Games) */}
      <section
        aria-label={t.sections.categoriesTitle}
        className="mx-auto mt-3.5 w-full max-w-6xl px-4 sm:mt-16 sm:px-6 lg:mt-[120px]"
      >
        <Reveal>
          <div
            data-testid="home-category-chips"
            className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center"
          >
            {CATEGORY_CHIPS.map(({ id, to, search, Icon }) => (
              <Link
                key={id}
                to={to}
                search={search}
                className="ocean-glass inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full border border-border px-5 text-base font-medium text-foreground shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:text-primary hover:shadow-lift active:scale-[0.98] whitespace-nowrap"
              >
                <Icon className="size-4 text-primary" aria-hidden="true" />
                <span>{t.categories[id] || id}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 5. Continue where you left off (compact horizontal cards) */}
      {(recentTools.length > 0 || savedTools.length > 0) && (
        <section
          aria-label={t.sections.continueTitle}
          className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6 lg:mt-[120px]"
        >
          <Reveal>
            <div className="flex flex-col gap-8">
              {recentTools.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-foreground sm:text-xl">
                      <Clock className="size-5 text-primary" aria-hidden="true" />
                      <span>{t.sections.continueTitle}</span>
                    </h2>
                    <button
                      type="button"
                      onClick={clearRecentTools}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-destructive cursor-pointer"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      <span>{t.sections.clear}</span>
                    </button>
                  </div>
                  <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x">
                    {recentTools.map((tool) => (
                      <Link
                        key={`recent-${tool.slug}`}
                        to={`/tools/${tool.slug}`}
                        className="card-ocean flex w-[240px] shrink-0 snap-start items-center gap-3 p-3"
                      >
                        <img
                          src={toWebpAsset(tool.image)}
                          alt={tool.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="size-12 shrink-0 rounded-xl bg-muted/40 object-cover"
                        />
                        <span className="truncate text-base font-semibold text-foreground">
                          {tool.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {savedTools.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-foreground sm:text-xl">
                      <Heart
                        className="size-5 fill-destructive text-destructive"
                        aria-hidden="true"
                      />
                      <span>{t.sections.savedTitle}</span>
                    </h2>
                    <Link
                      to="/tools"
                      search={{ saved: true, page: 1 }}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-sm font-semibold text-primary hover:underline"
                    >
                      <span>{t.sections.manageAll}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div
                    data-testid="home-favorites-row"
                    className="no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x"
                  >
                    {savedTools.map((tool) => (
                      <Link
                        key={`saved-${tool.slug}`}
                        to={`/tools/${tool.slug}`}
                        className="card-ocean flex w-[240px] shrink-0 snap-start items-center gap-3 p-3"
                      >
                        <img
                          src={toWebpAsset(tool.image)}
                          alt={tool.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="size-12 shrink-0 rounded-xl bg-muted/40 object-cover"
                        />
                        <span className="truncate text-base font-semibold text-foreground">
                          {tool.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </section>
      )}

      {/* 6. Flagship Tools — Bento Grid (1 Large Card: Xphantor Studio + 4 Small Cards) */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6 lg:mt-[120px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {t.sections.popularTitle}
              </h2>
              <p className="mt-2.5 max-w-lg text-base text-muted-foreground">
                {t.sections.popularSubtitle}
              </p>
            </div>
            <Link
              to="/tools"
              search={{ page: 1 }}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-primary"
            >
              <span>{t.sections.viewAllTools}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            data-testid="popular-bento-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2"
          >
            {heroBento ? (
              <div className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
                <ToolCard tool={heroBento} featuredLarge />
              </div>
            ) : null}

            {sideBento.map((tool) => (
              <div key={tool.slug} className="h-full">
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 7. Trending Tools — Horizontal Scrollable Row */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6 lg:mt-[120px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {t.sections.trendingTitle}
              </h2>
              <p className="mt-2.5 max-w-lg text-base text-muted-foreground">
                {t.sections.trendingSubtitle}
              </p>
            </div>
            <Link
              to="/tools"
              search={{ page: 1 }}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-primary"
            >
              <span>{t.sections.viewAllTools}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            data-testid="trending-tools-row"
            className="no-scrollbar mt-8 grid grid-cols-1 gap-5 pb-2 pt-2 sm:flex sm:overflow-x-auto sm:pb-4 sm:snap-x sm:snap-mandatory"
          >
            {trendingTools.map((tool) => (
              <div key={tool.slug} className="w-full sm:w-[300px] sm:shrink-0 sm:snap-start">
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8. Games Section — 4 Games Preview + "Play All 24 Games" */}
      <section className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6 lg:mt-[120px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {t.sections.arcadeTitle}
              </h2>
              <p className="mt-2.5 max-w-lg text-base text-muted-foreground">
                {t.sections.arcadeSubtitle}
              </p>
            </div>
            <Link
              to="/games"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98] whitespace-nowrap"
            >
              <Gamepad2 className="size-5" aria-hidden="true" />
              <span>{t.sections.playAllGames}</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            data-testid="home-games-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {previewGames.map((game) => (
              <Link
                key={game.slug}
                to="/games"
                className="card-ocean group flex h-full flex-col overflow-hidden text-left"
              >
                <div className="relative overflow-hidden bg-muted/40">
                  <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                    <GameCover slug={game.slug} title={game.title} />
                  </div>
                </div>
                <div className="flex flex-col gap-1 p-4">
                  <h3 className="text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
                    {game.title}
                  </h3>
                  <p className="line-clamp-2 text-base text-muted-foreground">{game.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 9. Why ToolNami? (Fast, Private, Free, No Signup) */}
      <WhyToolNamiSection />

      {/* Single Calm Banner at Bottom (no pop-ups or deceptive ads) */}
      <CalmBottomBanner />
    </div>
  );
}
