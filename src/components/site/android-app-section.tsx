import {
  Camera,
  ChevronDown,
  Download,
  ExternalLink,
  Gamepad2,
  Home,
  LayoutGrid,
  Search,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/site/reveal";
import {
  APK_DOWNLOAD_URL,
  APK_FILE_SIZE_LABEL,
  APK_FILENAME,
  APK_MIN_ANDROID,
  APK_RELEASES_URL,
  APK_VERSION,
} from "@/lib/app-download";
import { useLanguage } from "@/lib/i18n";
import { TOTAL_GAMES_COUNT, TOTAL_TOOLS_COUNT } from "@/lib/site-metrics";

export function AndroidApkPill({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <a
      href={APK_DOWNLOAD_URL}
      download={APK_FILENAME}
      target="_blank"
      rel="noreferrer noopener"
      data-testid="download-apk-pill"
      className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98] whitespace-nowrap shrink-0 ${className}`}
    >
      <Download className="size-4 shrink-0" aria-hidden="true" />
      <span>{compact ? t.appDownload.downloadShort : t.appDownload.downloadBtn}</span>
      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold leading-none tabular-nums">
        v{APK_VERSION}
      </span>
    </a>
  );
}

/**
 * High-craft Android APK download section featuring a clean CSS phone preview,
 * real native capabilities summary, direct GitHub Release link, and install guide.
 */
export function AndroidAppSection() {
  const { t } = useLanguage();
  const [guideOpen, setGuideOpen] = useState(false);

  const features = [
    { key: "downloads", Icon: Download, label: t.appDownload.features.downloads },
    { key: "uploads", Icon: Camera, label: t.appDownload.features.uploads },
    { key: "offline", Icon: WifiOff, label: t.appDownload.features.offline },
    { key: "free", Icon: ShieldCheck, label: t.appDownload.features.free },
  ];

  return (
    <section
      id="android-app"
      aria-label={t.appDownload.badge}
      className="mx-auto mt-12 w-full max-w-6xl scroll-mt-24 px-4 sm:mt-16 sm:px-6 lg:mt-24"
    >
      <Reveal>
        <div className="ocean-glass relative overflow-hidden rounded-[28px] border border-border p-6 shadow-lift sm:rounded-[32px] sm:p-10 lg:p-12">
          {/* Subtle ocean ambient sheen inside card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary/14 blur-3xl dark:bg-primary/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 size-64 rounded-full bg-accent/18 blur-3xl dark:bg-accent/12"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* Left Copy & Actions */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-soft/90 px-3.5 py-1.5 text-xs font-semibold text-primary">
                <Smartphone className="size-3.5" aria-hidden="true" />
                <span>{t.appDownload.badge}</span>
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                {t.appDownload.title}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.appDownload.subtitle}
              </p>

              {/* Feature Grid */}
              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                {features.map(({ key, Icon, label }) => (
                  <li
                    key={key}
                    className="flex items-center gap-3 rounded-2xl border border-border/75 bg-background/60 px-3.5 py-2.5 text-sm font-medium text-foreground backdrop-blur-md"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{label}</span>
                  </li>
                ))}
              </ul>

              {/* Primary CTA Row */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={APK_DOWNLOAD_URL}
                  download={APK_FILENAME}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-testid="home-download-apk-btn"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98] sm:w-auto sm:text-base whitespace-nowrap"
                >
                  <Download className="size-5 shrink-0" aria-hidden="true" />
                  <span>{t.appDownload.downloadBtn}</span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold tabular-nums">
                    v{APK_VERSION}
                  </span>
                </a>

                <a
                  href={APK_RELEASES_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-testid="github-release-link"
                  className="ocean-glass inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:text-primary active:scale-[0.98] sm:w-auto sm:text-base whitespace-nowrap"
                >
                  <span>{t.appDownload.githubReleaseBtn}</span>
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-3 text-xs font-medium text-muted-foreground">
                {APK_MIN_ANDROID} · {APK_FILE_SIZE_LABEL} · {t.appDownload.versionNote}
              </p>

              {/* Expandable 3-step install guide */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setGuideOpen((v) => !v)}
                  aria-expanded={guideOpen}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:underline cursor-pointer sm:text-sm"
                >
                  <span>{t.appDownload.guideToggle}</span>
                  <ChevronDown
                    className={`size-4 transition-transform duration-200 ${
                      guideOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {guideOpen ? (
                  <ol className="page-enter mt-2.5 space-y-2 rounded-2xl border border-border/80 bg-background/70 p-4 text-xs leading-relaxed text-foreground sm:text-sm">
                    {t.appDownload.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground tabular-nums">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </div>
            </div>

            {/* Right Interactive-Looking Phone Preview Mockup (pure CSS) */}
            <div className="flex justify-center lg:justify-end" aria-hidden="true">
              <div className="relative w-full max-w-[260px] rounded-[36px] border-[7px] border-slate-900/90 bg-background p-2.5 shadow-[0_28px_60px_-20px_rgba(2,132,199,0.42)] dark:border-slate-800 dark:shadow-[0_28px_60px_-18px_rgba(2,132,199,0.34)]">
                {/* Speaker / Camera Notch */}
                <div className="mx-auto mb-2.5 h-4 w-20 rounded-full bg-slate-900/90 dark:bg-slate-800" />

                {/* Screen Content */}
                <div className="surface-hero relative overflow-hidden rounded-[24px] border border-border/70 px-3 pt-4 pb-3">
                  {/* Mini Sun */}
                  <div className="mx-auto size-7 rounded-full bg-accent shadow-[0_0_24px_color-mix(in_oklab,var(--accent)_70%,transparent)]" />
                  <p className="mt-2 text-center font-display text-sm font-bold text-foreground">
                    Tool<span className="text-primary">Nami</span>
                  </p>
                  <p className="mt-0.5 text-center text-[10px] text-muted-foreground">
                    {TOTAL_TOOLS_COUNT} Tools · {TOTAL_GAMES_COUNT} Games
                  </p>

                  {/* Mini Glass Search */}
                  <div className="mt-3 flex items-center gap-1.5 rounded-full border border-border bg-white/88 px-2.5 py-1.5 shadow-soft dark:bg-slate-900/75">
                    <Search className="size-3 text-primary" />
                    <span className="text-[10px] text-muted-foreground">Search any tool…</span>
                  </div>

                  {/* Mini 2x2 Tool Tiles */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {[
                      { label: "PDF", sub: "Compress" },
                      { label: "Image", sub: "Resize" },
                      { label: "QR Code", sub: "Create" },
                      { label: "Arcade", sub: `${TOTAL_GAMES_COUNT} Games` },
                    ].map((tile) => (
                      <div
                        key={tile.label}
                        className="rounded-xl border border-border/80 bg-white/85 p-2 shadow-soft dark:bg-slate-900/70"
                      >
                        <div className="h-6 rounded-lg bg-gradient-to-br from-primary/20 via-sky-300/20 to-primary/10" />
                        <p className="mt-1.5 text-[10px] font-bold leading-none text-foreground">
                          {tile.label}
                        </p>
                        <p className="mt-0.5 text-[9px] text-muted-foreground">{tile.sub}</p>
                      </div>
                    ))}
                  </div>

                  {/* Mini Floating Glass Dock */}
                  <div className="ocean-dock mt-3 flex items-center justify-around rounded-2xl px-2 py-1.5 text-muted-foreground">
                    <span className="inline-flex size-6 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Home className="size-3.5" />
                    </span>
                    <LayoutGrid className="size-3.5" />
                    <Gamepad2 className="size-3.5" />
                    <Search className="size-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
