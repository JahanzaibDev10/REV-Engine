import { Brain, CheckCircle2, ArrowRight } from "lucide-react";
import { AI_REVENUE_SECTION } from "@/data/revenue-services";
import { EyebrowLabel, MagneticButton, SectionReveal } from "../primitives";
import { RevenueBlueprintTimeline } from "./RevenueBlueprintTimeline";

export function AIRevenueIntelligence() {
  const {
    eyebrow,
    heading,
    description,
    analysisAreas,
    deliverable,
    supportingText,
    timeline,
    cta,
  } = AI_REVENUE_SECTION;

  return (
    <section
      id="revenue-ai"
      className="relative scroll-mt-[96px] overflow-hidden bg-brand-navy py-[clamp(4rem,10vw,9rem)]"
      aria-labelledby="revenue-ai-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50 bg-[radial-gradient(50rem_25rem_at_10%_0%,#1a1f5c_0%,transparent_55%),radial-gradient(37.5rem_18.75rem_at_90%_100%,rgba(244,122,32,0.35)_0%,transparent_60%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid grid-cols-1 gap-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-12 lg:items-start">
          <SectionReveal className="lg:col-span-5">
            <EyebrowLabel>{eyebrow}</EyebrowLabel>
            <h2
              id="revenue-ai-heading"
              className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.06] text-white text-balance"
            >
              {heading}
            </h2>
            <p className="mt-5 text-[clamp(0.9375rem,2vw,1rem)] leading-relaxed text-white/70">
              {description}
            </p>

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-orange text-white"
                aria-hidden="true"
              >
                <Brain className="h-5 w-5" strokeWidth={2} />
              </div>
              <p className="text-[13.5px] leading-relaxed text-white/75">
                Revenue intelligence before revenue execution - diagnosis first, then practical
                recovery and outbound plans.
              </p>
            </div>

            <div className="mt-8">
              <MagneticButton href={cta.href} variant="primary">
                {cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </SectionReveal>

          <SectionReveal className="lg:col-span-7" delay={0.1}>
            <h3 className="sr-only">Analysis areas</h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {analysisAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 backdrop-blur-sm transition-colors hover:border-brand-orange/30 hover:bg-white/8"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-orange"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span className="text-[clamp(0.8125rem,1.8vw,0.875rem)] font-medium text-white/85">
                    {area}
                  </span>
                </li>
              ))}
            </ul>

            <RevenueBlueprintTimeline
              phases={timeline}
              deliverable={deliverable}
              supportingText={supportingText}
            />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
