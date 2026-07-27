import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Founder } from "@/components/site/Sections";
import { TEAM } from "@/data/site-content";
import { EyebrowLabel, SectionReveal } from "@/components/site/primitives";
import { Users } from "lucide-react";

export const Route = createFileRoute("/team")({
  component: TeamPage,
  head: () => ({
    meta: [
      { title: "Meet Our Team — RevEngine-IQ" },
      {
        name: "description",
        content:
          "Meet Kristie Morgan, Founder & CEO of RevEngine-IQ, and the senior revenue professionals supporting CRM recovery, pipeline acceleration, and outbound execution.",
      },
    ],
  }),
});

function TeamPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow={TEAM.eyebrow} heading={TEAM.heading} description={TEAM.description} />
      <Founder />

      <section className="relative bg-brand-ivory py-[clamp(4rem,10vw,9rem)]">
        <div className="container-x">
          <SectionReveal className="max-w-2xl mb-12">
            <EyebrowLabel>Our experts</EyebrowLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,5vw,2.75rem)] font-semibold text-brand-navy">
              A team built for B2B revenue execution.
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM.members.map((member, i) => (
              <SectionReveal key={member.name} delay={i * 0.08}>
                <article
                  className={`flex h-full flex-col rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(16,20,58,0.35)] ${
                    member.featured
                      ? "border-brand-orange/30 bg-white ring-1 ring-brand-orange/20"
                      : "border-brand-navy/10 bg-white"
                  }`}
                >
                  <div
                    className={`mb-5 grid h-12 w-12 place-items-center rounded-xl ${
                      member.featured
                        ? "bg-brand-orange text-white"
                        : "bg-brand-navy text-brand-orange"
                    }`}
                    aria-hidden="true"
                  >
                    <Users className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-brand-navy">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-brand-orange font-semibold">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-brand-ink/70">{member.bio}</p>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
