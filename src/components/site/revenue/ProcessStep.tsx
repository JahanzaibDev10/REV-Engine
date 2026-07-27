import type { LucideIcon } from "lucide-react";

type ProcessStepProps = {
  step: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  index: number;
};

export function ProcessStep({ step, title, description, Icon }: ProcessStepProps) {
  return (
    <div className="group relative flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-white p-4 sm:p-5 md:p-6 transition-all hover:-translate-y-1 hover:shadow-[0_1.5625rem_3.75rem_-1.875rem_rgba(16,20,58,0.35)]">
      <div className="relative mb-4 flex items-center justify-between sm:mb-5">
        <div
          className="grid h-14 w-14 place-items-center rounded-full bg-brand-navy text-white ring-4 ring-brand-ivory sm:h-16 sm:w-16 sm:ring-[0.4rem]"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5 text-brand-orange sm:h-6 sm:w-6" strokeWidth={2} />
        </div>
        <span className="font-display text-2xl font-semibold text-brand-navy/10 sm:text-3xl">
          {step}
        </span>
      </div>
      <h3 className="font-display text-base font-semibold text-brand-navy sm:text-lg">{title}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/65 sm:text-[14px]">
        {description}
      </p>
    </div>
  );
}
