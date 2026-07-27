import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Services, Process } from "@/components/site/Sections";
import {
  RevenueIntelligenceHero,
  RevenueServicePortfolio,
  AIRevenueIntelligence,
  RevenueRecoveryProcess,
  PilotProgrammeCTA,
} from "@/components/site/revenue";

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () => ({
    meta: [{ title: "Our Solutions — RevEngine-IQ" }],
  }),
});

function SolutionsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our Solutions"
        heading="Intelligent outreach. Real revenue generated results."
        description="From B2B lead generation and appointment setting to revenue intelligence and recovery — our services support every stage of the B2B revenue journey."
      />
      <Services />
      <RevenueIntelligenceHero />
      <RevenueServicePortfolio />
      <AIRevenueIntelligence />
      <RevenueRecoveryProcess />
      <Process />
      <PilotProgrammeCTA />
    </SiteLayout>
  );
}
