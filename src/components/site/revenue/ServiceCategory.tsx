import type { ServiceCategoryData } from "@/data/revenue-services";
import { SectionReveal } from "../primitives";
import { ServiceCard } from "./ServiceCard";

type ServiceCategoryProps = {
  category: ServiceCategoryData;
  categoryIndex: number;
};

export function ServiceCategory({ category, categoryIndex }: ServiceCategoryProps) {
  const gridCols =
    category.services.length >= 4
      ? "sm:grid-cols-2 xl:grid-cols-4"
      : category.services.length === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <div className="not-first:mt-[clamp(2.5rem,6vw,4rem)]">
      <SectionReveal delay={categoryIndex * 0.05}>
        <h3 className="font-display text-[clamp(1.375rem,3vw,1.75rem)] font-semibold text-brand-navy">
          {category.title}
        </h3>
        <div
          className="mt-2 h-px w-full max-w-[12rem] bg-gradient-to-r from-brand-orange to-transparent"
          aria-hidden="true"
        />
      </SectionReveal>

      <div className={`mt-8 grid grid-cols-1 gap-5 ${gridCols}`}>
        {category.services.map((service, i) => (
          <SectionReveal key={service.id} delay={categoryIndex * 0.05 + i * 0.06}>
            <ServiceCard service={service} index={i} />
          </SectionReveal>
        ))}
      </div>
    </div>
  );
}
