import { SERVICE_CATEGORIES, SERVICE_PORTFOLIO_INTRO } from "@/data/revenue-services";
import { EyebrowLabel } from "../primitives";
import { ServiceCategory } from "./ServiceCategory";

export function RevenueServicePortfolio() {
  const { heading, subheading } = SERVICE_PORTFOLIO_INTRO;

  return (
    <section
      id="revenue-portfolio"
      className="relative bg-brand-ivory py-[clamp(3rem,8vw,7rem)]"
      aria-labelledby="revenue-portfolio-heading"
    >
      <div className="container-x">
        <div className="max-w-3xl">
          <EyebrowLabel>Service Portfolio</EyebrowLabel>
          <h2
            id="revenue-portfolio-heading"
            className="mt-4 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] text-brand-navy text-balance"
          >
            {heading}
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-brand-ink/70 sm:text-[15px]">
            {subheading}
          </p>
        </div>

        <div className="mt-[clamp(1.75rem,5vw,3rem)]">
          {SERVICE_CATEGORIES.map((category, i) => (
            <ServiceCategory key={category.id} category={category} categoryIndex={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
