import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ServiceDetailPage } from "@/components/site/services/ServicePages";
import { getMajorService } from "@/data/major-services";

const SERVICE = getMajorService("pipeline-activation")!;

export const Route = createFileRoute("/services/pipeline-activation")({
 component: PipelineActivationPage,
 head: () => ({
 meta: [
 { title: `${SERVICE.title} - RevEngine-IQ` },
 { name: "description", content: SERVICE.summary },
 ],
 }),
});

function PipelineActivationPage() {
 return (
 <SiteLayout>
 <ServiceDetailPage service={SERVICE} />
 </SiteLayout>
 );
}
