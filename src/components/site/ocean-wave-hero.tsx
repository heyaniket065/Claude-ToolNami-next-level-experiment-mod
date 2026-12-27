import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Download, Search, Shuffle, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { APK_DOWNLOAD_URL, APK_FILENAME, APK_VERSION } from "@/lib/app-download";
import { COMPLETE_TOOLS, searchTools } from "@/lib/complete-tools";
import { useLanguage } from "@/lib/i18n";
import { TOTAL_TOOLS_COUNT, getPopularBentoTools, toWebpAsset } from "@/lib/site-metrics";

const QUICK_TOOL_LINKS = [
  { label: "YouTube FFmpeg", slug: "youtube-ffmpeg-converter" },
  { label: "PDF Compress", slug: "pdf-compressor" },
  { label: "Image Compress", slug: "image-compressor" },
  { label: "QR Code", slug: "qr-code-generator" },
  { label: "EMI Calc", slug: "emi-calculator" },
];

export function OceanWaveHero() {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { t } = useLanguage();

  const suggestions = useMemo(() => {
    const query = term.trim();
    if (!query) {
      return getPopularBentoTools();
    }
    return searchTools(query).slice(0, 6);
  }, [term]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    navigate({ to: "/tools", search: { q: term.trim() || undefined, page: 1 } });
  };

  const handleSurpriseMe = () => {
    const available = COMPLETE_TOOLS.filter((tool) => !tool.isUnavailable);
    const pool = available.length > 0 ? available : COMPLETE_TOOLS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      navigate({ to: `/tools/${picked.slug}` });
    }
  };

  return (
    <section className="surface-hero relative z-20 flex w-full flex-col justify-center overflow-x-clip border-b border-border/70 sm:min-h-[calc(100svh-4rem)]">
      {/* Decorative Background Layer (clipped independently so search dropdown never clips) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft Glowing Yellow Sun framing the headline cleanly */}
        <div className="hero-sun-halo absolute -top-8 left-1/2 size-44 -translate-x-1/2 rounded-full sm:-top-10 sm:size-64 lg:-top-12 lg:size-80" />
        <div className="absolute top-6 left-1/2 size-14 -translate-x-1/2 rounded-full bg-accent/85 shadow-[0_0_56px_color-mix(in_oklab,var(--accent)_62%,transparent)] dark:bg-accent/70 sm:top-10 sm:size-24 lg:top-12 lg:size-28" />

        {/* Three Slowly Moving Blue SVG Waves (20s CSS loop) */}
        <div className="absolute right-0 bottom-0 left-0 h-20 overflow-hidden sm:h-52 lg:h-60">
          {/* Wave 1 — Back */}
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            className="hero-wave-back absolute bottom-0 left-0 -ml-[6%] h-full w-[114%] text-primary/10 dark:text-primary/14"
          >
            <path
              fill="currentColor"
              d="M0,120 C240,196 420,28 720,104 C1020,180 1200,48 1440,116 L1440,240 L0,240 Z"
            />
          </svg>
          {/* Wave 2 — Middle */}
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            className="hero-wave-mid absolute bottom-0 left-0 -ml-[6%] h-[84%] w-[114%] text-primary/14 dark:text-primary/20"
          >
            <path
              fill="currentColor"
              d="M0,148 C300,72 540,204 840,132 C1100,68 1280,164 1440,120 L1440,240 L0,240 Z"
            />
          </svg>
          {/* Wave 3 — Front */}
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            className="hero-wave-front absolute bottom-0 left-0 -ml-[6%] h-[62%] w-[114%] text-primary/18 dark:text-primary/28"
          >
            <path
              fill="currentColor"
              d="M0,168 C260,218 520,118 780,168 C1040,216 1240,136 1440,164 L1440,240 L0,240 Z"
            />
          </svg>
        </div>
      </div>

      {/* Main Centered Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pt-24 pb-12 text-center sm:px-6 sm:pt-36 sm:pb-24 lg:pt-40">
        <p className="text-xs font-semibold tracking-wider text-primary uppercase sm:text-sm">
          {t.hero.eyebrow}
        </p>

        <h1 className="mx-auto mt-2.5 max-w-4xl text-[2.15rem] leading-[1.06] font-bold tracking-tight text-foreground sm:mt-4 sm:text-6xl lg:text-7xl">
          {t.hero.titleStart}
          <span className="text-gradient-brand">{t.hero.titleHighlight}</span>
        </h1>

        <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">
          {t.hero.subtitle}
        </p>

        {/* Frosted White Glass Search Bar with Blue Focus Glow & Suggestions Dropdown */}
        <div
          ref={searchBoxRef}
          className="relative mx-auto mt-6 w-full max-w-2xl text-left sm:mt-9"
        >
          <form
            onSubmit={handleSearch}
            role="search"
            aria-label="Search all tools"
            className="ocean-search-glass flex w-full items-center gap-1.5 rounded-full p-1.5 pl-4 sm:gap-2 sm:p-2 sm:pl-5"
          >
            <label htmlFor="home-search-input" className="sr-only">
              {t.hero.searchPlaceholder}
            </label>
            <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="relative min-w-0 flex-1">
              {!term ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 flex w-full items-center truncate text-left text-sm text-muted-foreground sm:text-base"
                >
                  <span className="truncate sm:hidden">
                    {`${t.nav.search} ${TOTAL_TOOLS_COUNT} ${t.nav.tools.toLowerCase()}...`}
                  </span>
                  <span className="hidden truncate sm:inline">{t.hero.searchPlaceholder}</span>
                </span>
              ) : null}
              <input
                ref={inputRef}
                id="home-search-input"
                value={term}
                autoComplete="off"
                aria-expanded={showSuggestions}
                aria-controls="hero-search-suggestions"
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setShowSuggestions(false);
                    inputRef.current?.blur();
                  }
                }}
                className="min-h-[46px] w-full min-w-0 bg-transparent text-base text-foreground outline-none"
              />
            </div>
            {term ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setTerm("");
                  inputRef.current?.focus();
                }}
                className="inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="submit"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform duration-150 hover:brightness-105 active:scale-[0.98] cursor-pointer sm:min-h-[46px] sm:px-6 whitespace-nowrap"
            >
              {t.hero.searchButton}
            </button>
          </form>

          {/* Suggested Tools Dropdown */}
          {showSuggestions ? (
            <div
              id="hero-search-suggestions"
              data-testid="hero-search-suggestions"
              role="listbox"
              aria-label="Suggested tools"
              className="page-enter absolute top-full right-0 left-0 z-50 mt-2.5 max-h-[340px] overflow-y-auto rounded-[24px] border border-border bg-white/95 p-2 shadow-lift backdrop-blur-xl dark:bg-[oklch(0.205_0.052_252/0.96)]"
            >
              <p className="px-3 pt-2 pb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {term.trim() ? t.nav.tools : t.sections.popularTitle}
              </p>
              {suggestions.length > 0 ? (
                <ul className="space-y-0.5">
                  {suggestions.map((tool) => (
                    <li key={tool.slug} role="option" aria-selected="false">
                      <Link
                        to={`/tools/${tool.slug}`}
                        onClick={() => setShowSuggestions(false)}
                        className="flex min-h-[52px] items-center gap-3 rounded-2xl px-3 py-2 transition-colors hover:bg-primary-soft/80 dark:hover:bg-primary/15"
                      >
                        <img
                          src={toWebpAsset(tool.image)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="size-9 shrink-0 rounded-xl bg-muted/40 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-foreground sm:text-base">
                            {tool.title}
                          </p>
                          <p className="truncate text-xs text-muted-foreground sm:text-sm">
                            {tool.summary}
                          </p>
                        </div>
                        <ArrowRight
                          className="size-4 shrink-0 text-primary opacity-75"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-4 text-center text-sm text-muted-foreground sm:text-base">
                  {t.common.noMatches}
                </p>
              )}
              <div className="mt-1 border-t border-border/60 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowSuggestions(false);
                    navigate({
                      to: "/tools",
                      search: { q: term.trim() || undefined, page: 1 },
                    });
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-2xl text-sm font-semibold text-primary transition-colors hover:bg-primary-soft/70 cursor-pointer"
                >
                  <span>{t.sections.viewAllTools}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {/* One-tap popular tool shortcuts for mobile thumb ergonomics */}
        <div className="no-scrollbar mx-auto mt-3.5 flex max-w-2xl items-center justify-start gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center">
          {QUICK_TOOL_LINKS.map((item) => (
            <Link
              key={item.slug}
              to={`/tools/${item.slug}`}
              className="inline-flex min-h-[34px] shrink-0 items-center rounded-full border border-border/75 bg-card/75 px-3.5 text-xs font-medium text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/45 hover:text-primary active:scale-95 whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Primary Action Row: Single Yellow Main Button + Ocean Glass Secondary */}
        <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
          <Link
            to="/tools"
            search={{ page: 1 }}
            data-testid="primary-yellow-cta"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent px-8 text-sm font-semibold text-accent-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98] sm:min-h-[52px] sm:w-auto sm:text-base whitespace-nowrap"
          >
            <span>{t.hero.exploreCta}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleSurpriseMe}
            data-testid="surprise-me-btn"
            className="ocean-glass inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-border px-7 text-sm font-semibold text-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary active:scale-[0.98] sm:min-h-[52px] sm:w-auto sm:text-base cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="size-4 text-primary" aria-hidden="true" />
            <span>{t.hero.surpriseMe}</span>
          </button>
        </div>

        {/* Subtle direct Android APK link for instant mobile discovery */}
        <div className="mt-4 flex items-center justify-center">
          <a
            href={APK_DOWNLOAD_URL}
            download={APK_FILENAME}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary-soft/60 sm:text-sm"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>
              {t.appDownload.downloadBtn} (Android v{APK_VERSION})
            </span>
          </a>
        </div>

        <p className="sr-only">Total available tools: {TOTAL_TOOLS_COUNT}</p>
      </div>
    </section>
  );
}
