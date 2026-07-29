import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ServiceDetailPage } from "@/components/site/services/ServicePages";
import { getMajorService } from "@/data/major-services";

const SERVICE = getMajorService("revenue-recovery")!;

export const Route = createFileRoute("/services/revenue-recovery")({
  component: RevenueRecoveryPage,
  head: () => ({
    meta: [
      { title: `${SERVICE.title} — RevEngine-IQ` },
      { name: "description", content: SERVICE.summary },
    ],
  }),
});

function RevenueRecoveryPage() {
  return (
    <SiteLayout>
      <ServiceDetailPage service={SERVICE} />
    </SiteLayout>
  );
}
