import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ServiceDetailPage } from "@/components/site/services/ServicePages";
import { getMajorService } from "@/data/major-services";

const SERVICE = getMajorService("revenue-crm-audits")!;

export const Route = createFileRoute("/services/revenue-crm-audits")({
  component: RevenueCrmAuditsPage,
  head: () => ({
    meta: [
      { title: `${SERVICE.title} — RevEngine-IQ` },
      { name: "description", content: SERVICE.summary },
    ],
  }),
});

function RevenueCrmAuditsPage() {
  return (
    <SiteLayout>
      <ServiceDetailPage service={SERVICE} />
    </SiteLayout>
  );
}
