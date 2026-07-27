import { CATEGORY_NAV } from "@/data/revenue-services";

export function ServiceCategoryNav() {
  return (
    <nav
      className="sticky top-[72px] z-30 border-b border-brand-navy/10 bg-white/90 backdrop-blur-xl sm:top-[80px]"
      aria-label="Service categories"
    >
      <div className="container-x">
        <ul className="flex gap-1 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_NAV.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                className="inline-flex rounded-full border border-brand-navy/10 bg-brand-ivory/80 px-3.5 py-2 text-[12px] font-semibold text-brand-navy/75 transition-colors hover:border-brand-orange/30 hover:bg-brand-orange/10 hover:text-brand-navy"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
