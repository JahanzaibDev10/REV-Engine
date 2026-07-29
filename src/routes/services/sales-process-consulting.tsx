import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ServiceDetailPage } from "@/components/site/services/ServicePages";
import { getMajorService } from "@/data/major-services";

const SERVICE = getMajorService("sales-process-consulting")!;

export const Route = createFileRoute("/services/sales-process-consulting")({
  component: SalesProcessConsultingPage,
  head: () => ({
    meta: [
      { title: `${SERVICE.title} — RevEngine-IQ` },
      { name: "description", content: SERVICE.summary },
    ],
  }),
});

function SalesProcessConsultingPage() {
  return (
    <SiteLayout>
      <ServiceDetailPage service={SERVICE} />
    </SiteLayout>
  );
}
