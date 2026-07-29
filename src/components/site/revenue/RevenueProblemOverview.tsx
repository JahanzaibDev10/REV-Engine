import { REVENUE_PROBLEM } from "@/data/revenue-services";
import { EyebrowLabel, SectionReveal } from "../primitives";

export function RevenueProblemOverview() {
  const { eyebrow, heading, description } = REVENUE_PROBLEM;

  return (
    <section
      id="revenue-problem"
      className="relative bg-white py-[clamp(3rem,7vw,5rem)]"
      aria-labelledby="revenue-problem-heading"
    >
      <div className="container-x">
        <SectionReveal className="max-w-3xl">
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
          <h2
            id="revenue-problem-heading"
            className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] text-brand-navy text-balance"
          >
            {heading}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-brand-ink/70 sm:text-base">
            {description}
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
