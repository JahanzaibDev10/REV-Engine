import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import {
  About,
  Services,
  Process,
  Industries,
  Testimonials,
  Results,
} from "@/components/site/Sections";
import {
  HomeWhySection,
  HomeEvolutionSection,
  HomeSpecializationsStrip,
  HomeFounderPreview,
  HomeRevenueTeaser,
} from "@/components/site/HomeSections";
import { CORE_SERVICES } from "@/data/site-content";
import { EyebrowLabel, MagneticButton, SectionReveal } from "@/components/site/primitives";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [{ title: "RevEngine-IQ — Intelligent Outreach. Real Revenue Results." }],
  }),
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <HomeSpecializationsStrip />
      <About compact />
      <HomeWhySection />
      <section className="relative bg-white py-[clamp(3.5rem,9vw,7rem)]">
        <div className="container-x">
          <SectionReveal className="max-w-2xl">
            <EyebrowLabel>What we specialize in</EyebrowLabel>
            <h2 className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] text-brand-navy text-balance">
              Every conversation is intentional. Every meeting is revenue-aligned.
            </h2>
            <p className="mt-4 text-[15px] text-brand-ink/70">
              Connect with the right decision-makers — Managers, Directors, VPs and C-Suite —
              through targeted B2B outreach that fills your pipeline.
            </p>
          </SectionReveal>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_SERVICES.map((s, i) => (
              <SectionReveal key={s} delay={i * 0.06}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-brand-navy/10 bg-brand-ivory/60 p-5 transition-all hover:-translate-y-0.5 hover:border-brand-orange/25 hover:shadow-[0_16px_40px_-24px_rgba(16,20,58,0.35)]">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                    strokeWidth={2}
                  />
                  <span className="text-[14px] sm:text-[15px] font-medium text-brand-navy">
                    {s}
                  </span>
                </div>
              </SectionReveal>
            ))}
          </div>
          <SectionReveal className="mt-10">
            <MagneticButton href="/solutions" variant="primary">
              View all solutions <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </SectionReveal>
        </div>
      </section>
      <HomeRevenueTeaser />
      <Services compact />
      <HomeEvolutionSection />
      <Process />
      <Results />
      <Industries compact />
      <HomeFounderPreview />
      <Testimonials />
      <section className="relative bg-brand-navy py-[clamp(3.5rem,9vw,7rem)] overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(50rem_25rem_at_20%_0%,#1a1f5c_0%,transparent_60%),radial-gradient(37.5rem_18.75rem_at_100%_100%,#F47A20_0%,transparent_65%)]" />
        <div className="container-x relative text-center px-[5%]">
          <SectionReveal>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold text-white text-balance">
              Let's build your next revenue engine.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] sm:text-base text-white/70">
              We help B2B companies book sales meetings with qualified decision-makers — without
              hiring or guessing.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md sm:max-w-none mx-auto">
              <MagneticButton
                href="/contact"
                variant="primary"
                className="w-full sm:w-auto justify-center"
              >
                Schedule a Discovery Call <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/about"
                className="inline-flex items-center justify-center text-sm font-semibold text-white/70 hover:text-brand-orange transition-colors py-3"
              >
                Learn about RevEngine-IQ →
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </SiteLayout>
  );
}
