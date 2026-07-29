import { Search, ListChecks, PenTool, Rocket, BarChart3 } from "lucide-react";
import { REVENUE_PROCESS_STEPS } from "@/data/revenue-services";
import { EyebrowLabel, SectionReveal } from "../primitives";
import { ProcessStep } from "./ProcessStep";

const STEP_ICONS = [Search, ListChecks, PenTool, Rocket, BarChart3];

export function RevenueRecoveryProcess() {
  return (
    <section
      id="revenue-process"
      className="relative scroll-mt-[96px] bg-white py-[clamp(4rem,10vw,9rem)]"
      aria-labelledby="revenue-process-heading"
    >
      <div className="container-x">
        <SectionReveal className="max-w-2xl">
          <EyebrowLabel>How it works</EyebrowLabel>
          <h2
            id="revenue-process-heading"
            className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.06] text-brand-navy text-balance"
          >
            From assessment to measurable pipeline movement.
          </h2>
          <p className="mt-5 text-[clamp(0.9375rem,2vw,1rem)] leading-relaxed text-brand-ink/70">
            A practical engagement path for CROs, VPs of Sales, founders, and Revenue Operations
            leaders - built around your CRM and sales process.
          </p>
        </SectionReveal>

        <div className="relative mt-[clamp(2rem,5vw,4rem)]">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[2.625rem] hidden h-px bg-gradient-to-r from-transparent via-brand-navy/20 to-transparent xl:block"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {REVENUE_PROCESS_STEPS.map((step, i) => (
              <ProcessStep
                key={step.step}
                step={step.step}
                title={step.title}
                description={step.description}
                Icon={STEP_ICONS[i] ?? Search}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
