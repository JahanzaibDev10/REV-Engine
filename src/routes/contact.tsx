import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Request a Revenue Assessment — RevEngine-IQ" },
      {
        name: "description",
        content:
          "Contact RevEngine-IQ to request a revenue assessment, CRM audit, pipeline reactivation program, or white-glove B2B appointment setting. Based in Lillington, NC — serving nationwide.",
      },
    ],
  }),
});

function ContactPage() {
  return (
    <SiteLayout>
      <Contact standalone />
    </SiteLayout>
  );
}
