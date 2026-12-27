import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import * as Icons from "lucide-react";
import { useState } from "react";

import type { Tool, ToolCategory } from "@/lib/tools-data";
import { Skeleton } from "@/components/ui/skeleton";
import { useRecentAndSavedTools } from "@/hooks/use-recent-tools";
import { getToolBySlug } from "@/lib/complete-tools";
import { useLanguage } from "@/lib/i18n";
import { resolveSimpleToolBadge, toWebpAsset, type SimpleBadge } from "@/lib/site-metrics";

function CategoryIcon({
  name,
  className,
}: {
  name?: string | null | undefined;
  className?: string | undefined;
}) {
  const Fallback = Icons.Wrench;
  const Comp = (name && (Icons as unknown as Record<string, typeof Fallback>)[name]) || Fallback;
  return <Comp className={className} aria-hidden="true" />;
}

export function badgeStyleClass(badge: SimpleBadge): string {
  switch (badge) {
    case "Hot":
      return "bg-primary text-primary-foreground";
    case "New":
      return "bg-accent text-accent-foreground";
    case "Trending":
    default:
      return "bg-white/92 text-primary border border-sky-200/80 backdrop-blur-md dark:bg-slate-900/90 dark:text-sky-300 dark:border-sky-400/25";
  }
}

export function ToolCard({
  tool,
  category: _category,
  featuredLarge = false,
  compact = false,
}: {
  tool: Tool;
  category?: ToolCategory | undefined;
  featuredLarge?: boolean;
  compact?: boolean;
}) {
  const completeTool = getToolBySlug(tool.slug);
  const initialImage =
    (tool as Tool & { image?: string }).image ||
    tool.thumbnail_url ||
    completeTool?.image ||
    `/assets/tools/${tool.slug}.png`;
  const webpImage = toWebpAsset(initialImage);

  const [imgSrc, setImgSrc] = useState<string>(webpImage);
  const [imgFailed, setImgFailed] = useState(false);
  const { isToolSaved, toggleToolSaved } = useRecentAndSavedTools();
  const { t } = useLanguage();

  const targetSlug = completeTool?.slug || tool.slug;
  const saved = isToolSaved(targetSlug);
  const badge = resolveSimpleToolBadge(targetSlug, completeTool?.badge?.tone, tool.featured);

  return (
    <article className="card-ocean group relative flex h-full flex-col overflow-hidden text-left">
      {/* Entire card clickable */}
      <Link
        to={`/tools/${targetSlug}`}
        aria-label={tool.title}
        className="flex h-full flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        {/* Image Container */}
        <div
          className={`relative w-full overflow-hidden bg-muted/40 ${
            featuredLarge
              ? "aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[260px]"
              : compact
                ? "aspect-[4/3] sm:aspect-[16/10]"
                : "aspect-[16/10]"
          }`}
        >
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center bg-primary-soft text-primary">
              <Icons.Wrench className="size-8 opacity-70 sm:size-10" aria-hidden="true" />
            </div>
          ) : (
            <img
              src={imgSrc}
              alt={tool.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => {
                if (imgSrc !== initialImage) {
                  setImgSrc(initialImage);
                } else if (imgSrc !== "/assets/tools/3d-image-compressor.webp") {
                  setImgSrc("/assets/tools/3d-image-compressor.webp");
                } else {
                  setImgFailed(true);
                }
              }}
              className="block h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          )}

          {/* Subtle bottom vignette for crisp separation */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/15 to-transparent"
          />

          {/* Single small badge (Hot, New, or Trending) */}
          {badge ? (
            <span
              className={`absolute inline-flex items-center rounded-full font-semibold leading-none shadow-sm ${
                compact
                  ? "top-2 left-2 px-2 py-1 text-[10px] sm:top-3 sm:left-3 sm:px-2.5 sm:text-[11px]"
                  : "top-3 left-3 px-2.5 py-1 text-[11px]"
              } ${badgeStyleClass(badge)}`}
            >
              {t.badges[badge]}
            </span>
          ) : null}
        </div>

        {/* Clean Minimal Body: Title + Description */}
        <div
          className={`flex flex-col ${
            featuredLarge
              ? "gap-1.5 p-4 sm:p-6"
              : compact
                ? "gap-1 p-3 sm:gap-1.5 sm:p-4"
                : "gap-1.5 p-4"
          }`}
        >
          <h3
            className={`font-semibold leading-snug text-card-foreground transition-colors group-hover:text-primary ${
              featuredLarge
                ? "text-lg sm:text-2xl"
                : compact
                  ? "line-clamp-1 text-sm sm:line-clamp-2 sm:text-base"
                  : "text-base sm:text-lg"
            }`}
          >
            {tool.title}
          </h3>
          <p
            className={`text-muted-foreground ${
              compact
                ? "line-clamp-1 text-xs sm:line-clamp-2 sm:text-sm"
                : "line-clamp-2 text-sm sm:text-base"
            }`}
          >
            {tool.description}
          </p>
        </div>
      </Link>

      {/* Favorite button persisted in localStorage */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void toggleToolSaved(targetSlug, tool.title);
        }}
        aria-label={(saved ? t.common.removeFromFavorites : t.common.saveToFavorites).replace(
          "{title}",
          tool.title,
        )}
        aria-pressed={saved}
        className={`absolute z-20 inline-flex items-center justify-center rounded-full border transition-transform duration-150 active:scale-90 cursor-pointer ${
          compact
            ? "top-1.5 right-1.5 size-9 sm:top-2 sm:right-2 sm:size-11"
            : "top-2 right-2 min-h-[42px] min-w-[42px]"
        } ${
          saved
            ? "border-destructive/40 bg-destructive text-destructive-foreground shadow-sm"
            : "border-slate-200/80 bg-white/92 text-slate-600 backdrop-blur-md hover:text-destructive dark:border-white/15 dark:bg-slate-900/88 dark:text-slate-200"
        }`}
      >
        <Heart className={`${compact ? "size-3.5 sm:size-4" : "size-4"} ${saved ? "fill-current" : ""}`} aria-hidden="true" />
      </button>
    </article>
  );
}

export function ToolCardSkeleton() {
  return (
    <div className="ocean-glass overflow-hidden rounded-[22px] border border-border shadow-soft sm:rounded-[24px]">
      <Skeleton className="aspect-[4/3] w-full rounded-none sm:aspect-[16/10]" />
      <div className="space-y-2 p-3 sm:p-4">
        <Skeleton className="h-4 w-3/4 sm:h-5" />
        <Skeleton className="h-3.5 w-full sm:h-4" />
      </div>
    </div>
  );
}

export { CategoryIcon };
