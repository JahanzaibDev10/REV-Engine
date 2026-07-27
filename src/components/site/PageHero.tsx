import { EyebrowLabel, SectionReveal } from "./primitives";

type PageHeroProps = {
  eyebrow?: string;
  heading: string;
  description?: string;
  dark?: boolean;
};

export function PageHero({ eyebrow, heading, description, dark = true }: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden pt-[calc(72px+clamp(2.5rem,6vw,4rem))] sm:pt-[calc(80px+clamp(2.5rem,6vw,4rem))] pb-[clamp(2.5rem,6vw,4rem)] ${
        dark ? "bg-brand-navy text-white" : "bg-brand-ivory text-brand-navy"
      }`}
    >
      {dark && (
        <div
          className="pointer-events-none absolute inset-0 opacity-50 bg-[radial-gradient(50rem_25rem_at_15%_0%,#1a1f5c_0%,transparent_60%),radial-gradient(37.5rem_18.75rem_at_85%_100%,rgba(244,122,32,0.25)_0%,transparent_60%)]"
          aria-hidden="true"
        />
      )}
      <div className="container-x relative max-w-3xl">
        <SectionReveal>
          {eyebrow && <EyebrowLabel>{eyebrow}</EyebrowLabel>}
          <h1
            className={`${eyebrow ? "mt-5" : ""} font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.06] text-balance ${
              dark ? "text-white" : "text-brand-navy"
            }`}
          >
            {heading}
          </h1>
          {description && (
            <p
              className={`mt-5 text-[clamp(0.9375rem,2vw,1.0625rem)] leading-relaxed ${
                dark ? "text-white/70" : "text-brand-ink/70"
              }`}
            >
              {description}
            </p>
          )}
        </SectionReveal>
      </div>
    </section>
  );
}
