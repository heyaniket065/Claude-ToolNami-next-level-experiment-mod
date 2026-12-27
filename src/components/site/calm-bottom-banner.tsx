import { Coffee } from "lucide-react";

import { useLanguage } from "@/lib/i18n";
import { openSupportDialog } from "@/lib/support-config";

/**
 * Single calm, respectful banner at the bottom of the page — replaces all popup & deceptive ads.
 */
export function CalmBottomBanner() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="ToolNami sponsorship notice"
      className="mx-auto mt-12 w-full max-w-6xl px-4 sm:mt-16 sm:px-6 lg:mt-24"
    >
      <div className="ocean-glass flex flex-col items-start justify-between gap-4 rounded-[24px] border border-border p-5 shadow-soft sm:flex-row sm:items-center sm:p-7">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-foreground">{t.sections.calmBannerTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">{t.sections.calmBannerBody}</p>
        </div>
        <button
          type="button"
          onClick={openSupportDialog}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98] cursor-pointer whitespace-nowrap"
        >
          <Coffee className="size-4" aria-hidden="true" />
          <span>{t.sections.calmBannerCta}</span>
        </button>
      </div>
    </section>
  );
}
