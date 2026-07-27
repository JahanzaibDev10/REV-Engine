import { CheckCircle2 } from "lucide-react";
import { VALUE_PROPOSITION } from "@/data/revenue-services";
import { EyebrowLabel, MagneticButton, SectionReveal } from "../primitives";
import { ArrowRight } from "lucide-react";

export function ValueProposition() {
  const { eyebrow, heading, description, sides } = VALUE_PROPOSITION;

  return (
    <section
      className="relative bg-white py-[clamp(3.5rem,9vw,7rem)]"
      aria-labelledby="value-proposition-heading"
    >
      <div className="container-x">
        <SectionReveal className="max-w-3xl">
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
          <h2
            id="value-proposition-heading"
            className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] text-brand-navy text-balance"
          >
            {heading}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-brand-ink/70">{description}</p>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {sides.map((side, i) => (
            <SectionReveal key={side.id} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-brand-navy/10 bg-brand-ivory/70 p-6 sm:p-8">
                <h3 className="font-display text-xl font-semibold text-brand-navy sm:text-2xl">
                  {side.title}
                </h3>
                <ul className="mt-6 space-y-3">
                  {side.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] text-brand-ink/75">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal className="mt-10">
          <MagneticButton href="/solutions#revenue-portfolio" variant="primary">
            Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </SectionReveal>
      </div>
    </section>
  );
}
