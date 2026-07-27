import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SectionReveal } from "@/components/site/primitives";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [{ title: "Privacy Policy — RevEngine-IQ" }],
  }),
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" heading="Privacy Policy" dark={false} />
      <section className="relative bg-white py-[clamp(3rem,8vw,5rem)]">
        <div className="container-x max-w-3xl prose prose-neutral">
          <SectionReveal>
            <p className="text-[15px] leading-relaxed text-brand-ink/75">
              RevEngine-IQ respects your privacy. Information submitted through our contact forms is
              used solely to respond to your inquiry and provide requested services. We do not sell
              personal information to third parties.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/75">
              For questions about this policy, please{" "}
              <Link to="/contact" className="font-semibold text-brand-orange hover:text-brand-navy">
                contact us
              </Link>
              .
            </p>
          </SectionReveal>
        </div>
      </section>
    </SiteLayout>
  );
}
