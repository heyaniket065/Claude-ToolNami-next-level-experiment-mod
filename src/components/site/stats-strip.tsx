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
      aria-label="Platform highlights"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6 lg:mt-[120px]"
    >
      <div
        ref={containerRef}
        data-testid="stats-strip"
        className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
      >
        {items.map(({ key, Icon, value, label }) => (
          <div
            key={key}
            className="card-ocean flex flex-col items-center justify-center gap-2 p-6 text-center sm:p-7"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <p className="font-display text-2xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl">
              {value}
            </p>
            <p className="text-sm font-medium text-muted-foreground sm:text-base">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
