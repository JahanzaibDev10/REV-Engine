import { ArrowRight } from "lucide-react";
import { REVENUE_HERO } from "@/data/revenue-services";
import { EyebrowLabel, MagneticButton, SectionReveal } from "../primitives";
import { RevenueIntelligenceVisual } from "./RevenueIntelligenceVisual";

export function RevenueIntelligenceHero() {
  const { eyebrow, heading, description, primaryCta, secondaryCta } = REVENUE_HERO;

  return (
    <section
      id="revenue-intelligence"
      className="relative scroll-mt-[96px] overflow-hidden bg-white py-[clamp(4rem,10vw,9rem)]"
      aria-labelledby="revenue-intelligence-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(56.25rem_28.125rem_at_0%_0%,rgba(244,122,32,0.06)_0%,transparent_55%),radial-gradient(43.75rem_21.875rem_at_100%_100%,rgba(16,20,58,0.04)_0%,transparent_60%)]"
        aria-hidden="true"
      />

      <div className="container-x relative grid grid-cols-1 items-center gap-[clamp(2.5rem,6vw,4rem)] lg:grid-cols-2">
        <SectionReveal>
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
          <h2
            id="revenue-intelligence-heading"
            className="mt-5 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.06] text-brand-navy text-balance"
          >
            {heading}
          </h2>
          <p className="mt-6 max-w-xl text-[clamp(0.9375rem,2vw,1.03125rem)] leading-relaxed text-brand-ink/75">
            {description}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <MagneticButton href={primaryCta.href} variant="primary" className="w-full sm:w-auto">
              {primaryCta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={secondaryCta.href}
              variant="outlineDark"
              className="w-full sm:w-auto"
            >
              {secondaryCta.label}
            </MagneticButton>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.12}>
          <RevenueIntelligenceVisual />
        </SectionReveal>
      </div>
    </section>
  );
}
