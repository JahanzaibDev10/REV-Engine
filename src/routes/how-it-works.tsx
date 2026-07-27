import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import {
  RevenueRecoveryProcess,
  PilotProgrammeCTA,
} from "@/components/site/revenue";
import { MagneticButton, SectionReveal, EyebrowLabel } from "@/components/site/primitives";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/how-it-works")({
  component: HowItWorksPage,
  head: () => ({
    meta: [
      { title: "How It Works — RevEngine-IQ" },
      {
        name: "description",
        content:
          "See how RevEngine-IQ assesses your CRM, prioritizes recoverable opportunities, builds a practical plan, executes recovery or outbound, and measures pipeline movement.",
      },
    ],
  }),
});

const ENGAGEMENT_POINTS = [
  "Built around your CRM and sales process",
  "Assessment followed by an implementation roadmap",
  "Optional managed execution after the plan is clear",
  "No guaranteed revenue or closed-deal promises",
] as const;

function HowItWorksPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="How It Works"
        heading="From CRM insight to measurable pipeline movement."
        description="RevEngine-IQ follows a clear engagement path: assess, prioritize, plan, execute, and measure — whether you need revenue recovery, pipeline acceleration, or new outbound generation."
      />

      <section className="relative bg-white py-[clamp(3rem,7vw,5rem)]">
        <div className="container-x">
          <SectionReveal className="max-w-3xl">
            <EyebrowLabel>Engagement approach</EyebrowLabel>
            <h2 className="mt-4 font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-[1.12] text-brand-navy text-balance">
              Revenue intelligence before revenue execution.
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-brand-ink/70 sm:text-[15px]">
              Most providers start with more outreach. We begin by examining where revenue is being
              lost, delayed, overlooked, or inaccurately forecasted — then execute only where it
              creates the most value.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ENGAGEMENT_POINTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-brand-ink/75">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="/contact" variant="primary">
                Request a Revenue Assessment <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/solutions" variant="outlineDark">
                Explore Our Services
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>

      <RevenueRecoveryProcess />
      <PilotProgrammeCTA />
    </SiteLayout>
  );
}
