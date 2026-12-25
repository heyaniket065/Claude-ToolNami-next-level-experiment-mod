import { Download, WifiOff, X } from "lucide-react";
import { useState } from "react";

import { useOnlineStatus, usePWAInstall } from "@/hooks/use-pwa-install";
import { useLanguage } from "@/lib/i18n";

export function PWAInstallButton({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { t } = useLanguage();

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 ${className}`}
      >
        <Download className="size-4" aria-hidden="true" />
        <span>{compact ? t.pwa.installShort : t.pwa.install}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-soft transition-colors hover:border-primary/40 hover:text-primary cursor-pointer whitespace-nowrap shrink-0 ${className}`}
        >
          <Download className="size-4 text-primary" aria-hidden="true" />
          <span>{compact ? t.pwa.installShort : t.pwa.install}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6 shadow-lift">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-foreground">{t.pwa.iosTitle}</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.pwa.close}
                  className="inline-flex min-h-[44px] min-w-[44px] -mt-2 -mr-2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {t.pwa.iosSteps}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground cursor-pointer"
              >
                {t.pwa.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { t } = useLanguage();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-[72px] left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-2 text-sm font-medium text-foreground shadow-lift backdrop-blur-md whitespace-nowrap"
    >
      <WifiOff className="size-4 text-primary shrink-0" aria-hidden="true" />
      <span>{t.pwa.offline}</span>
    </div>
  );
}
