import { SERVICE_CATEGORIES, SERVICE_PORTFOLIO_INTRO } from "@/data/revenue-services";
import { EyebrowLabel, SectionReveal } from "../primitives";
import { ServiceCategory } from "./ServiceCategory";

export function RevenueServicePortfolio() {
  const { heading, subheading } = SERVICE_PORTFOLIO_INTRO;

  return (
    <section
      id="revenue-portfolio"
      className="relative bg-brand-ivory py-[clamp(4rem,10vw,9rem)]"
      aria-labelledby="revenue-portfolio-heading"
    >
      <div className="container-x">
        <SectionReveal className="max-w-3xl">
          <EyebrowLabel>Service Portfolio</EyebrowLabel>
          <h2
            id="revenue-portfolio-heading"
            className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.06] text-brand-navy text-balance"
          >
            {heading}
          </h2>
          <p className="mt-5 text-[clamp(0.9375rem,2vw,1rem)] leading-relaxed text-brand-ink/70">
            {subheading}
          </p>
        </SectionReveal>

        <div className="mt-[clamp(2.5rem,6vw,4rem)]">
          {SERVICE_CATEGORIES.map((category, i) => (
            <ServiceCategory key={category.id} category={category} categoryIndex={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
