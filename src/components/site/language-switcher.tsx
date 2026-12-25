import { Globe } from "lucide-react";

import { LANGUAGE_OPTIONS, useLanguage, type AppLanguage } from "@/lib/i18n";

export function LanguageSwitcher({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { lang, setLang, t } = useLanguage();

  if (compact) {
    return (
      <div
        role="group"
        aria-label={t.nav.language}
        className={`inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 ${className}`}
      >
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = lang === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLang(opt.code as AppLanguage)}
              aria-pressed={active}
              className={`min-h-[36px] min-w-[44px] rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.nativeLabel}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <label
      className={`relative inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 ${className}`}
    >
      <Globe className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <span className="sr-only">{t.nav.language}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as AppLanguage)}
        aria-label={t.nav.language}
        className="h-full min-h-[42px] bg-transparent pr-1 text-sm font-medium text-foreground outline-none cursor-pointer"
      >
        {LANGUAGE_OPTIONS.map((opt) => (
          <option key={opt.code} value={opt.code} className="bg-card text-foreground">
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
