import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { Contact } from "@/components/site/Contact";
import {
  About,
  Founder,
  Industries,
  Testimonials,
  Results,
} from "@/components/site/Sections";
import {
  HomeWhySection,
  HomeEvolutionSection,
  HomeSpecializationsStrip,
  HomeRevenueTeaser,
  HomeStatsBanner,
  HomeCoreServicesGrid,
  HomeEngagementSection,
  HomeIndustriesDetail,
  HomeTeamSection,
  HomeFeaturedArticle,
} from "@/components/site/HomeSections";
import {
  ValueProposition,
  RevenueRecoveryProcess,
  RevenueIntelligenceHero,
  RevenueServicePortfolio,
  AIRevenueIntelligence,
  PilotProgrammeCTA,
  ServiceCategoryNav,
  RevenueProblemOverview,
  ServicesFaq,
} from "@/components/site/revenue";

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

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function HomePage() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const timer = window.setTimeout(() => scrollToHash(hash), 350);
      return () => window.clearTimeout(timer);
    }
  }, []);

  return (
    <SiteLayout>
      <Hero />
      <HomeStatsBanner />
      <HomeSpecializationsStrip />
      <ValueProposition />
      <About compact />
      <HomeWhySection />
      <HomeCoreServicesGrid />
      <HomeRevenueTeaser />
      <HomeEvolutionSection />
      <RevenueProblemOverview />
      <ServiceCategoryNav />
      <RevenueIntelligenceHero />
      <RevenueServicePortfolio />
      <AIRevenueIntelligence />
      <ServicesFaq />
      <HomeEngagementSection />
      <RevenueRecoveryProcess />
      <Results />
      <Industries />
      <HomeIndustriesDetail />
      <Founder />
      <HomeTeamSection />
      <HomeFeaturedArticle />
      <Testimonials />
      <PilotProgrammeCTA />
      <Contact />
    </SiteLayout>
  );
}
