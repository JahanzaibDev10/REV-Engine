import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [{ title: "Contact Us — RevEngine-IQ" }],
  }),
});

function ContactPage() {
  return (
    <SiteLayout>
      <Contact standalone />
    </SiteLayout>
  );
}
