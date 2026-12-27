import { Link } from "@tanstack/react-router";
import { Download, Facebook, Github, Instagram, Mail, Youtube } from "lucide-react";

import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { APK_DOWNLOAD_URL, APK_FILENAME, APK_VERSION, GITHUB_REPO_URL } from "@/lib/app-download";
import { useLanguage } from "@/lib/i18n";

const SOCIALS = [
  { label: "GitHub", href: GITHUB_REPO_URL, Icon: Github },
  { label: "YouTube", href: "https://youtube.com/@luminalm065", Icon: Youtube },
  { label: "Instagram", href: "https://www.instagram.com/hey_aniket_065", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/share/19cdfcUFpw/", Icon: Facebook },
  { label: "Email", href: "mailto:support.neoluxetrust@gmail.com", Icon: Mail },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-14 border-t border-border bg-card/65 pb-28 backdrop-blur-xl lg:mt-24 lg:pb-0">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        {/* Left: Logo + short line + APK link */}
        <div className="flex flex-col gap-2.5">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">{t.sections.footerTagline}</p>
          <a
            href={APK_DOWNLOAD_URL}
            download={APK_FILENAME}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-[38px] w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary-soft/75 px-3.5 text-xs font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-primary-soft"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>
              {t.appDownload.downloadBtn} · v{APK_VERSION}
            </span>
          </a>
        </div>

        {/* Center: Social icons including GitHub */}
        <div className="flex flex-wrap items-center gap-2" aria-label="Social links">
          {SOCIALS.map(({ label, href, Icon }) => {
            const isMail = href.startsWith("mailto:");
            return (
              <a
                key={label}
                href={href}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer noopener"}
                aria-label={label}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/85 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:text-primary active:scale-[0.96]"
              >
                <Icon className="size-[18px]" aria-hidden="true" />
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
