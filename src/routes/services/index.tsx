import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ServicesOverviewPage } from "@/components/site/services/ServicePages";

export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () => ({
    meta: [
      {
        title: "Services — Revenue Recovery & Pipeline Improvement | RevEngine-IQ",
      },
      {
        name: "description",
        content:
          "RevEngine-IQ services: Revenue & CRM audits, revenue recovery, sales process consulting, and pipeline acceleration — with clear packages and assessment CTAs.",
      },
    ],
  }),
});

function ServicesPage() {
  return (
    <SiteLayout>
      <ServicesOverviewPage />
    </SiteLayout>
  );
}
