import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Youtube } from "lucide-react";

import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { useLanguage } from "@/lib/i18n";

const SOCIALS = [
  { label: "YouTube", href: "https://youtube.com/@luminalm065", Icon: Youtube },
  { label: "Instagram", href: "https://www.instagram.com/hey_aniket_065", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/share/19cdfcUFpw/", Icon: Facebook },
  { label: "Email", href: "mailto:support.neoluxetrust@gmail.com", Icon: Mail },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-border bg-card/65 pb-24 backdrop-blur-xl lg:mt-[120px] lg:pb-0">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Left: Logo + short line */}
        <div className="flex flex-col gap-2">
          <Logo />
          <p className="text-sm text-muted-foreground">{t.sections.footerTagline}</p>
        </div>

        {/* Center: Strictly 4 social icons */}
        <div className="flex items-center gap-2.5" aria-label="Social links">
          {SOCIALS.map(({ label, href, Icon }) => {
            const isMail = href.startsWith("mailto:");
            return (
              <a
                key={label}
                href={href}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer noopener"}
                aria-label={label}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-card/85 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:text-primary active:scale-[0.98]"
              >
                <Icon className="size-5" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        {/* Right: Privacy, Terms & Language */}
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground">
          <Link
            to="/privacy-policy"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-primary"
          >
            {t.sections.privacy}
          </Link>
          <Link
            to="/terms"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-primary"
          >
            {t.sections.terms}
          </Link>
          <LanguageSwitcher />
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p suppressHydrationWarning>© {new Date().getFullYear()} ToolNami</p>
          <p>Aniket Bhalerao · LuminaLM</p>
        </div>
      </div>
    </footer>
  );
}
