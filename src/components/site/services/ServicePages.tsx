import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { MajorService } from "@/data/major-services";
import { MAJOR_SERVICES, SERVICES_OVERVIEW } from "@/data/major-services";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/revenue/CTASection";
import { EyebrowLabel, MagneticButton, SectionReveal } from "@/components/site/primitives";

export function ServicesOverviewPage() {
  const { eyebrow, heading, description, primaryCta, secondaryCta } = SERVICES_OVERVIEW;

  return (
    <>
      <PageHero eyebrow={eyebrow} heading={heading} description={description} dark />
      <section className="relative bg-white py-[clamp(3rem,8vw,5.5rem)]">
        <div className="container-x">
          <SectionReveal className="mx-auto max-w-3xl text-center">
            <p className="text-[15px] leading-relaxed text-brand-ink/70">
              Start with Pipeline Creation and Activation when you need net-new qualified
              opportunities. Move into Acceleration and Execution when you need velocity and
              measurable revenue outcomes.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <MagneticButton href={primaryCta.href} variant="primary">
                {primaryCta.label} <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href={secondaryCta.href} variant="outlineDark">
                {secondaryCta.label}
              </MagneticButton>
            </div>
          </SectionReveal>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {MAJOR_SERVICES.map((service, i) => (
              <SectionReveal key={service.slug} delay={i * 0.06}>
                <a
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-brand-ivory/40 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/30 hover:shadow-[0_24px_60px_-30px_rgba(16,20,58,0.35)]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-orange">
                    {service.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.35rem,3vw,1.75rem)] font-semibold text-brand-navy">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-brand-ink/70">
                    {service.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-semibold text-brand-orange transition-colors group-hover:text-brand-navy">
                    View service & packages <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        variant="navy"
        eyebrow="Ready to grow pipeline?"
        heading="Book an Assessment or Request a Revenue Audit."
        description="Tell us about your pipeline goals. We'll recommend the right mix of Creation, Activation, Acceleration, and Execution."
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
      />
    </>
  );
}

export function ServiceDetailPage({ service }: { service: MajorService }) {
  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        heading={service.title}
        description={service.description}
        dark
      />

      <section className="relative bg-white py-[clamp(3rem,8vw,5rem)]">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <SectionReveal className="lg:col-span-7">
            <EyebrowLabel>What we examine & execute</EyebrowLabel>
            <h2 className="mt-5 font-display text-[clamp(1.6rem,3.5vw,2.25rem)] font-semibold text-brand-navy text-balance">
              Built for Pipeline Creation, Activation, Acceleration, and Execution.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/70">{service.summary}</p>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.focuses.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-brand-ink/80">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionReveal>

          <SectionReveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-2xl border border-brand-navy/10 bg-brand-ivory/50 p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-orange">
                Outcomes
              </p>
              <ul className="mt-5 space-y-4">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-brand-ink/80">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                <MagneticButton href={service.primaryCta.href} variant="primary" className="w-full">
                  {service.primaryCta.label} <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  href={service.secondaryCta.href}
                  variant="outlineDark"
                  className="w-full"
                >
                  {service.secondaryCta.label}
                </MagneticButton>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="relative bg-brand-ivory py-[clamp(3rem,8vw,5.5rem)]">
        <div className="container-x">
          <SectionReveal className="mx-auto max-w-2xl text-center">
            <EyebrowLabel>Packages & tiers</EyebrowLabel>
            <h2 className="mt-5 font-display text-[clamp(1.7rem,4vw,2.5rem)] font-semibold text-brand-navy text-balance">
              Choose the engagement level that matches your pipeline urgency.
            </h2>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {service.packages.map((pkg, i) => (
              <SectionReveal key={pkg.name} delay={i * 0.07}>
                <article
                  className={`flex h-full flex-col rounded-2xl border p-6 sm:p-7 ${
                    pkg.featured
                      ? "border-brand-orange/40 bg-white shadow-[0_24px_60px_-30px_rgba(244,122,32,0.45)] ring-1 ring-brand-orange/20"
                      : "border-brand-navy/10 bg-white"
                  }`}
                >
                  {pkg.featured && (
                    <span className="mb-3 w-fit rounded-full bg-brand-orange/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-xl font-semibold text-brand-navy">{pkg.name}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-brand-ink/70">{pkg.summary}</p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13.5px] text-brand-ink/80"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-brand-navy/10 pt-4 text-[12.5px] leading-relaxed text-brand-ink/55">
                    Best for: {pkg.bestFor}
                  </p>
                  <MagneticButton
                    href={service.primaryCta.href}
                    variant={pkg.featured ? "primary" : "outlineDark"}
                    className="mt-5 w-full"
                  >
                    {service.primaryCta.label}
                  </MagneticButton>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-white py-[clamp(2.5rem,6vw,4rem)]">
        <div className="container-x">
          <SectionReveal>
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-orange">
              Related services
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {MAJOR_SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
                <a
                  key={s.slug}
                  href={s.href}
                  className="rounded-full border border-brand-navy/10 bg-brand-ivory/60 px-4 py-2 text-[13px] font-medium text-brand-navy transition-colors hover:border-brand-orange/30 hover:text-brand-orange"
                >
                  {s.shortLabel}
                </a>
              ))}
              <a
                href="/services"
                className="rounded-full border border-brand-navy/10 bg-white px-4 py-2 text-[13px] font-medium text-brand-ink/70 transition-colors hover:text-brand-navy"
              >
                All services
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      <CTASection
        variant="navy"
        eyebrow="Next step"
        heading={service.primaryCta.label}
        description="Share a few details about your CRM and pipeline. We’ll recommend the right package and timeline."
        primaryCta={service.primaryCta}
        secondaryCta={service.secondaryCta}
      />
    </>
  );
}
