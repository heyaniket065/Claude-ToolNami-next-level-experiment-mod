import { ArrowLeft, ArrowRight, Heart, Palette, Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { useLanguage } from "@/lib/i18n";

export const WELCOME_TOUR_STORAGE_KEY = "toolnami:welcome-tour-done";

const STEP_ICONS = [Search, Heart, Palette];

/**
 * Calm, unobtrusive 3-step Welcome Tour shown once to first-time visitors.
 * Stored locally in localStorage so it never nags returning users.
 */
export function WelcomeTour() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(WELCOME_TOUR_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem(WELCOME_TOUR_STORAGE_KEY) === "1";
    } catch {
      seen = true;
    }

    const timer = !seen ? window.setTimeout(() => setOpen(true), 900) : undefined;
    const onOpenTour = () => {
      setStep(0);
      setOpen(true);
    };
    window.addEventListener("toolnami:open-tour", onOpenTour);

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener("toolnami:open-tour", onOpenTour);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, dismiss]);

  if (!open) return null;

  const total = t.tour.steps.length;
  const current = t.tour.steps[step] ?? t.tour.steps[0];
  const Icon = STEP_ICONS[step] ?? Search;
  const isLast = step >= total - 1;
  const stepLabel = t.tour.stepOf
    .replace("{current}", String(step + 1))
    .replace("{total}", String(total));

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="welcome-tour-title"
      data-testid="welcome-tour"
      className="page-enter ocean-glass fixed right-3 bottom-[84px] left-3 z-40 mx-auto max-w-md rounded-[24px] border border-border bg-white/92 p-5 shadow-lift dark:bg-[oklch(0.21_0.052_252/0.94)] sm:right-auto sm:bottom-6 sm:left-6 sm:mx-0"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-wide text-primary">{stepLabel}</p>
            <h2
              id="welcome-tour-title"
              className="font-display text-base font-bold leading-snug text-foreground"
            >
              {current?.title}
            </h2>
          </div>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label={t.tour.skip}
          className="-mt-1 -mr-1 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{current?.body}</p>

      <div className="mt-4 flex items-center justify-between gap-2">
        {/* Progress dots */}
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {t.tour.steps.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                idx === step ? "w-6 bg-primary" : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {step === 0 ? (
            <button
              type="button"
              onClick={dismiss}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
            >
              {t.tour.skip}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-full border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary cursor-pointer"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>{t.tour.back}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (isLast) {
                dismiss();
              } else {
                setStep((s) => Math.min(total - 1, s + 1));
              }
            }}
            data-testid="welcome-tour-next"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span>{isLast ? t.tour.done : t.tour.next}</span>
            {!isLast && <ArrowRight className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </aside>
  );
}
