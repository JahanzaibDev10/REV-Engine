import type { LucideIcon } from "lucide-react";
import { SectionReveal } from "../primitives";

type ProcessStepProps = {
  step: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  index: number;
};

export function ProcessStep({ step, title, description, Icon, index }: ProcessStepProps) {
  return (
    <SectionReveal delay={index * 0.1}>
      <div className="group relative flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-white p-[clamp(1.25rem,3vw,1.75rem)] transition-all hover:-translate-y-1 hover:shadow-[0_1.5625rem_3.75rem_-1.875rem_rgba(16,20,58,0.35)]">
        <div className="relative mb-6 flex items-center justify-between">
          <div
            className="grid h-[clamp(4.5rem,10vw,5.5rem)] w-[clamp(4.5rem,10vw,5.5rem)] place-items-center rounded-full bg-brand-navy text-white ring-[0.5rem] ring-brand-ivory"
            aria-hidden="true"
          >
            <Icon className="h-6 w-6 text-brand-orange" strokeWidth={2} />
          </div>
          <span className="font-display text-[clamp(2rem,5vw,2.5rem)] font-semibold text-brand-navy/10">
            {step}
          </span>
        </div>
        <h3 className="font-display text-[clamp(1.125rem,2.5vw,1.25rem)] font-semibold text-brand-navy">
          {title}
        </h3>
        <p className="mt-3 text-[clamp(0.8125rem,1.8vw,0.875rem)] leading-relaxed text-brand-ink/65">
          {description}
        </p>
      </div>
    </SectionReveal>
  );
}
