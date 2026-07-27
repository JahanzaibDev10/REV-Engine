import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SectionReveal } from "@/components/site/primitives";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [{ title: "Terms and Conditions — RevEngine-IQ" }],
  }),
});

function TermsPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" heading="Terms and Conditions" dark={false} />
      <section className="relative bg-white py-[clamp(3rem,8vw,5rem)]">
        <div className="container-x max-w-3xl">
          <SectionReveal>
            <p className="text-[15px] leading-relaxed text-brand-ink/75">
              By using RevEngine-IQ.com and engaging our services, you agree to our standard
              business terms for consultation, outreach, and revenue services. Specific engagement
              terms are provided in individual client agreements.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/75">
              Questions?{" "}
              <Link to="/contact" className="font-semibold text-brand-orange hover:text-brand-navy">
                Contact us
              </Link>
              .
            </p>
          </SectionReveal>
        </div>
      </section>
    </SiteLayout>
  );
}
