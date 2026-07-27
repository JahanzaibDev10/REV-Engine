import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { About } from "@/components/site/Sections";
import { ABOUT_CONTENT, SITE } from "@/data/site-content";
import { EyebrowLabel, SectionReveal } from "@/components/site/primitives";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About RevEngine-IQ — Revenue Intelligence Partner" },
      {
        name: "description",
        content:
          "Learn how RevEngine-IQ evolved from VES into a revenue intelligence and execution partner — recovering CRM pipeline and building new outbound opportunity for B2B teams.",
      },
    ],
  }),
});

function AboutPage() {
  const { evolution, whyTitle, whyIntro, appointmentSetting } = ABOUT_CONTENT;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        heading="Developing intelligent opportunities that drive revenue."
        description={ABOUT_CONTENT.intro}
      />
      <About />

      <section className="relative bg-white py-[clamp(4rem,10vw,9rem)]">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-14">
          <SectionReveal>
            <EyebrowLabel>{evolution.title}</EyebrowLabel>
            {evolution.paragraphs.map((p) => (
              <p
                key={p.slice(0, 30)}
                className="mt-5 text-[16px] leading-relaxed text-brand-ink/75"
              >
                {p}
              </p>
            ))}
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <EyebrowLabel>{whyTitle}</EyebrowLabel>
            <p className="mt-5 text-[16px] leading-relaxed text-brand-ink/75">{whyIntro}</p>
            <div className="mt-8 rounded-2xl border border-brand-navy/10 bg-brand-ivory/60 p-6">
              <h3 className="font-display text-xl font-semibold text-brand-navy">
                {appointmentSetting.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-brand-ink/70">
                {appointmentSetting.description}
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="relative bg-brand-ivory py-[clamp(4rem,10vw,9rem)]">
        <div className="container-x max-w-3xl">
          <SectionReveal>
            <EyebrowLabel>Featured</EyebrowLabel>
            <h2 className="mt-5 font-display text-[clamp(1.5rem,4vw,2rem)] font-semibold text-brand-navy">
              Business Now Publication on LinkedIn
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/70">
              Building predictable revenue through trust and leadership — a conversation with
              Kristie Morgan, Founder & CEO of RevEngine-IQ.
            </p>
            <a
              href={SITE.featuredArticle}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:text-brand-navy transition-colors"
            >
              Read the featured article <ExternalLink className="h-4 w-4" />
            </a>
          </SectionReveal>
        </div>
      </section>

      <section className="relative bg-brand-navy py-[clamp(3rem,8vw,5rem)]">
        <div className="container-x text-center">
          <p className="text-white/70">
            Ready to build your revenue engine?{" "}
            <Link
              to="/contact"
              className="font-semibold text-brand-orange hover:text-white transition-colors"
            >
              Book your Discovery Call →
            </Link>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
