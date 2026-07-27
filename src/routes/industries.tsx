import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Industries, Testimonials } from "@/components/site/Sections";
import { INDUSTRIES_CONTENT, SPECIALIZATIONS } from "@/data/site-content";
import { EyebrowLabel, MagneticButton, SectionReveal } from "@/components/site/primitives";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/industries")({
  component: IndustriesPage,
  head: () => ({
    meta: [
      { title: "Industries We Serve — RevEngine-IQ" },
      {
        name: "description",
        content:
          "RevEngine-IQ serves Cybersecurity, FinTech, EdTech, Healthcare, SaaS, and Professional Services with revenue recovery, CRM intelligence, and B2B pipeline execution.",
      },
    ],
  }),
});

function IndustriesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow={INDUSTRIES_CONTENT.eyebrow}
        heading={INDUSTRIES_CONTENT.heading}
        description={INDUSTRIES_CONTENT.description}
      />

      <section className="relative bg-brand-ivory py-[clamp(3rem,8vw,5rem)]">
        <div className="container-x">
          <SectionReveal>
            <p className="text-[13px] uppercase tracking-[0.18em] text-brand-ink/50 font-semibold">
              We specialize in
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SPECIALIZATIONS.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-white px-4 py-2 text-[13px] font-medium text-brand-navy"
                >
                  <CheckCircle2 className="h-4 w-4 text-brand-orange" strokeWidth={2} />
                  {s}
                </span>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <Industries />

      <section className="relative bg-white py-[clamp(4rem,10vw,9rem)]">
        <div className="container-x grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES_CONTENT.items.map((item, i) => (
            <SectionReveal key={item.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-brand-navy/10 bg-brand-ivory/60 p-6">
                <h3 className="font-display text-lg font-semibold text-brand-navy">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-brand-ink/70">{item.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      <Testimonials />

      <section className="relative bg-brand-navy py-[clamp(3rem,8vw,5rem)]">
        <div className="container-x text-center">
          <SectionReveal>
            <p className="text-white/70 mb-6">
              Connect with the right decision-makers in your industry.
            </p>
            <MagneticButton href="/contact" variant="primary">
              Book a Discovery Call <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </SectionReveal>
        </div>
      </section>
    </SiteLayout>
  );
}
