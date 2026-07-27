import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SERVICE_PAGE_HERO } from "@/data/revenue-services";
import {
  RevenueIntelligenceHero,
  RevenueServicePortfolio,
  AIRevenueIntelligence,
  PilotProgrammeCTA,
  ServiceCategoryNav,
  RevenueProblemOverview,
  ServicesFaq,
} from "@/components/site/revenue";

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () => ({
    meta: [
      {
        title:
          "Revenue Recovery & B2B Pipeline Services — RevEngine-IQ",
      },
      {
        name: "description",
        content:
          "Explore RevEngine-IQ services: Hidden Pipeline Assessment, CRM revenue audits, pipeline reactivation and acceleration, B2B lead generation, appointment setting, SDR-as-a-Service, and strategic revenue audits.",
      },
    ],
  }),
});

function SolutionsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow={SERVICE_PAGE_HERO.eyebrow}
        heading={SERVICE_PAGE_HERO.heading}
        description={SERVICE_PAGE_HERO.description}
      />
      <RevenueProblemOverview />
      <ServiceCategoryNav />
      <RevenueIntelligenceHero />
      <RevenueServicePortfolio />
      <AIRevenueIntelligence />
      <ServicesFaq />
      <PilotProgrammeCTA />
    </SiteLayout>
  );
}
