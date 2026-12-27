import { useEffect, useRef, useState } from "react";
import { Gamepad2, ShieldCheck, Sparkles, Wrench } from "lucide-react";

import { useLanguage } from "@/lib/i18n";
import { TOTAL_GAMES_COUNT, TOTAL_TOOLS_COUNT } from "@/lib/site-metrics";

function useCountUp(target: number, start: boolean, durationMs = 1100): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [target, start, durationMs]);

  return value;
}

export function StatsStrip() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    const fallback = window.setTimeout(() => setVisible(true), 1200);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const animatedTools = useCountUp(TOTAL_TOOLS_COUNT, visible);
  const animatedGames = useCountUp(TOTAL_GAMES_COUNT, visible);
  const animatedFree = useCountUp(100, visible);

  const items = [
    {
      key: "tools",
      Icon: Wrench,
      value: `${animatedTools}`,
      label: t.stats.toolsLabel,
    },
    {
      key: "games",
      Icon: Gamepad2,
      value: `${animatedGames}`,
      label: t.stats.gamesLabel,
    },
    {
      key: "free",
      Icon: Sparkles,
      value: `${animatedFree}%`,
      label: t.stats.freeLabel,
    },
    {
      key: "noupload",
      Icon: ShieldCheck,
      value: t.stats.noUploadValue,
      label: t.stats.noUploadLabel,
    },
  ];

  return (
    <section
      aria-label={t.common.platformHighlights}
      className="mx-auto mt-8 w-full max-w-6xl px-4 sm:mt-14 sm:px-6 lg:mt-20"
    >
      <div
        ref={containerRef}
        data-testid="stats-strip"
        className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
      >
        {items.map(({ key, Icon, value, label }) => (
          <div
            key={key}
            className="card-ocean flex flex-row items-center justify-start gap-3 px-3.5 py-3 text-left sm:flex-col sm:justify-center sm:gap-2.5 sm:p-6 sm:text-center"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary shadow-sm sm:size-12 sm:rounded-2xl">
              <Icon className="size-4 sm:size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-lg leading-tight font-bold tracking-tight text-foreground tabular-nums sm:text-3xl lg:text-4xl">
                {value}
              </p>
              <p className="truncate text-[11px] leading-tight font-medium text-muted-foreground sm:text-sm lg:text-base">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
