import type { ServiceCategoryData } from "@/data/revenue-services";
import { ServiceCard } from "./ServiceCard";

type ServiceCategoryProps = {
  category: ServiceCategoryData;
  categoryIndex: number;
};

export function ServiceCategory({ category }: ServiceCategoryProps) {
  const gridCols =
    category.services.length >= 4
      ? "sm:grid-cols-2"
      : category.services.length === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <div id={category.id} className="not-first:mt-[clamp(2rem,5vw,3.5rem)] scroll-mt-[96px]">
      <h3 className="font-display text-[clamp(1.25rem,3vw,1.625rem)] font-semibold text-brand-navy">
        {category.title}
      </h3>
      {category.description && (
        <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-brand-ink/65 sm:text-[15px]">
          {category.description}
        </p>
      )}
      <div
        className="mt-2 h-px w-full max-w-[12rem] bg-gradient-to-r from-brand-orange to-transparent"
        aria-hidden="true"
      />

      <div className={`mt-6 grid grid-cols-1 gap-4 sm:gap-5 ${gridCols}`}>
        {category.services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>
    </div>
  );
}
