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
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6 lg:mt-[120px]"
    >
      <Reveal>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.sections.whyTitle}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-base text-muted-foreground">
            {t.sections.whySubtitle}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div
          data-testid="why-toolnami-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pillars.map(({ key, Icon, title, body }) => (
            <div key={key} className="card-ocean flex flex-col items-start gap-3 p-6">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-card-foreground">{title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
