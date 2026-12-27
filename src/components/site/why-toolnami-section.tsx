import { CheckCircle2, ShieldCheck, Sparkles, Zap } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { useLanguage } from "@/lib/i18n";

export function WhyToolNamiSection() {
  const { t } = useLanguage();

  const pillars = [
    {
      key: "fast",
      Icon: Zap,
      title: t.why.fastTitle,
      body: t.why.fastBody,
    },
    {
      key: "private",
      Icon: ShieldCheck,
      title: t.why.privateTitle,
      body: t.why.privateBody,
    },
    {
      key: "free",
      Icon: Sparkles,
      title: t.why.freeTitle,
      body: t.why.freeBody,
    },
    {
      key: "nosignup",
      Icon: CheckCircle2,
      title: t.why.noSignupTitle,
      body: t.why.noSignupBody,
    },
  ];

  return (
    <section
      aria-label={t.sections.whyTitle}
      className="mx-auto mt-12 w-full max-w-6xl px-4 sm:mt-16 sm:px-6 lg:mt-24"
    >
      <Reveal>
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.sections.whyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:mt-2.5 sm:text-base">
            {t.sections.whySubtitle}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div
          data-testid="why-toolnami-grid"
          className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-4"
        >
          {pillars.map(({ key, Icon, title, body }) => (
            <div key={key} className="card-ocean flex flex-col items-start gap-2.5 p-4 sm:gap-3 sm:p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary sm:size-12 sm:rounded-2xl">
                <Icon className="size-5 sm:size-6" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-card-foreground sm:text-xl">{title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-base">{body}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
