import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import {
  About,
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
import {
  ValueProposition,
  RevenueRecoveryProcess,
} from "@/components/site/revenue";
import { MagneticButton, SectionReveal } from "@/components/site/primitives";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      {
        title:
          "RevEngine-IQ — Revenue Intelligence, CRM Recovery & B2B Pipeline Execution",
      },
      {
        name: "description",
        content:
          "RevEngine-IQ helps B2B companies recover revenue already sitting inside their CRM while building new outbound pipeline — CRM audits, pipeline reactivation, appointment setting, and revenue intelligence.",
      },
    ],
  }),
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <HomeSpecializationsStrip />
      <ValueProposition />
      <About compact />
      <HomeWhySection />
      <HomeRevenueTeaser />
      <HomeEvolutionSection />
      <RevenueRecoveryProcess />
      <Results />
      <Industries compact />
      <HomeFounderPreview />
      <Testimonials />
      <section className="relative bg-brand-navy py-[clamp(3.5rem,9vw,7rem)] overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(50rem_25rem_at_20%_0%,#1a1f5c_0%,transparent_60%),radial-gradient(37.5rem_18.75rem_at_100%_100%,#F47A20_0%,transparent_65%)]" />
        <div className="container-x relative text-center px-[5%]">
          <SectionReveal>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold text-white text-balance">
              Recover existing revenue. Build new pipeline.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] sm:text-base text-white/70">
              Combine revenue intelligence, CRM analysis, pipeline recovery, and white-glove outbound
              execution — customized around your sales process.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md sm:max-w-none mx-auto">
              <MagneticButton
                href="/contact"
                variant="primary"
                className="w-full sm:w-auto justify-center"
              >
                Request a Revenue Assessment <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/solutions"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-white hover:text-brand-navy transition-colors"
              >
                Explore Our Services →
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </SiteLayout>
  );
}
