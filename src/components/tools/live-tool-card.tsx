import { Link } from "@tanstack/react-router";
import { Heart, Wrench } from "lucide-react";
import { useState } from "react";

import { useRecentAndSavedTools } from "@/hooks/use-recent-tools";
import { useLanguage } from "@/lib/i18n";
import { type LiveTool } from "@/lib/phase1-tools";
import { resolveSimpleToolBadge } from "@/lib/site-metrics";
import { badgeStyleClass } from "@/components/site/tool-card";

export function LiveToolCard({
  tool,
  featuredLarge = false,
}: {
  tool: LiveTool;
  featuredLarge?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const { isToolSaved, toggleToolSaved } = useRecentAndSavedTools();
  const { t } = useLanguage();

  const saved = isToolSaved(tool.slug);
  const badge = tool.unavailable ? null : resolveSimpleToolBadge(tool.slug, tool.badge?.tone, true);

  return (
    <article className="card-ocean group relative flex h-full flex-col overflow-hidden text-left">
      <Link
        to={tool.to as "/tools/$slug"}
        aria-label={tool.title}
        className="flex h-full flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <div
          className={`relative w-full overflow-hidden bg-muted/40 ${
            featuredLarge
              ? "aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[260px]"
              : "aspect-[16/10]"
          }`}
        >
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center bg-primary-soft text-primary">
              <Wrench className="size-10 opacity-70" aria-hidden="true" />
            </div>
          ) : (
            <img
              src={tool.image}
              alt={tool.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`block h-full w-full object-cover transition-transform duration-300 ease-out ${
                tool.unavailable ? "opacity-75 grayscale-[30%]" : "group-hover:scale-[1.03]"
              }`}
            />
          )}

          {badge ? (
            <span
              className={`absolute top-3 left-3 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none shadow-sm ${badgeStyleClass(badge)}`}
            >
              {t.badges[badge]}
            </span>
          ) : null}
        </div>

        <div className={`flex flex-col gap-1.5 ${featuredLarge ? "p-5 sm:p-6" : "p-4 sm:p-5"}`}>
          <h3
            className={`font-semibold leading-snug text-card-foreground transition-colors group-hover:text-primary ${
              featuredLarge ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
            }`}
          >
            {tool.title}
          </h3>
          <p className="line-clamp-2 text-base text-muted-foreground">{tool.description}</p>
        </div>
      </Link>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void toggleToolSaved(tool.slug, tool.title);
        }}
        aria-label={(saved ? t.common.removeFromFavorites : t.common.saveToFavorites).replace(
          "{title}",
          tool.title,
        )}
        aria-pressed={saved}
        className={`absolute top-2 right-2 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition-transform duration-150 active:scale-90 cursor-pointer ${
          saved
            ? "border-destructive/40 bg-destructive text-destructive-foreground shadow-sm"
            : "border-border/60 bg-card/90 text-muted-foreground backdrop-blur-sm hover:text-destructive"
        }`}
      >
        <Heart className={`size-4 ${saved ? "fill-current" : ""}`} aria-hidden="true" />
      </button>
    </article>
  );
}
