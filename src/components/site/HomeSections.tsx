import { ArrowRight, Target, Shield, TrendingUp, Users, Zap, BarChart3, CheckCircle2, ExternalLink, Sparkles, Route } from "lucide-react";
import kristiePhoto from "@/assets/kristie-morgan.jpg";
import influentialWomenBadge from "@/assets/influential-women-badge.png";
import influentialWomenArticle from "@/assets/influential-women-article.png";
import {
  ABOUT_CONTENT,
  FOUNDER,
  FOUNDER_RECOGNITION,
  INDUSTRIES_CONTENT,
  SITE,
  SPECIALIZATIONS,
  TEAM,
} from "@/data/site-content";
import { MAJOR_SERVICES } from "@/data/major-services";
import { EyebrowLabel, MagneticButton, SectionReveal, StatCounter } from "./primitives";

const WHY_ICONS = [Target, Shield, TrendingUp, Users, Zap, BarChart3];

export function HomeWhySection() {
  const { whyTitle, whyIntro, differentiators } = ABOUT_CONTENT;

  return (
    <section className="relative bg-brand-navy py-[clamp(3.5rem,9vw,7rem)] overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(50rem_25rem_at_15%_0%,#1a1f5c_0%,transparent_60%),radial-gradient(37.5rem_18.75rem_at_85%_100%,rgba(244,122,32,0.3)_0%,transparent_60%)]" />
      <div className="container-x relative">
        <SectionReveal className="max-w-2xl">
          <EyebrowLabel>{whyTitle}</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] text-white text-balance">
            {whyIntro}
          </h2>
        </SectionReveal>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {differentiators.map((item, i) => {
            const Icon = WHY_ICONS[i] ?? Target;
            return (
              <SectionReveal key={item} delay={i * 0.07}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-orange/20 text-brand-orange">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <p className="text-[14px] sm:text-[15px] font-medium leading-snug text-white/85">
                    {item}
                  </p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeEvolutionSection() {
  const { evolution, partnership } = ABOUT_CONTENT;

  return (
    <section className="relative bg-brand-ivory py-[clamp(3.5rem,9vw,7rem)]">
      <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <SectionReveal>
          <EyebrowLabel>{evolution.title}</EyebrowLabel>
          {evolution.paragraphs.map((p) => (
            <p
              key={p.slice(0, 28)}
              className="mt-5 text-[clamp(0.9375rem,2vw,1rem)] leading-relaxed text-brand-ink/75"
            >
              {p}
            </p>
          ))}
          <MagneticButton href="#about" variant="ghost" className="mt-8 !px-0">
            Read our full story <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <div className="rounded-2xl border border-brand-navy/10 bg-white p-6 sm:p-8 shadow-[0_20px_60px_-30px_rgba(16,20,58,0.2)]">
            <p className="text-[11px] uppercase tracking-[0.18em] text-brand-orange font-semibold">
              {partnership.title}
            </p>
            <p className="mt-4 text-[clamp(1rem,2.5vw,1.125rem)] leading-relaxed text-brand-ink/75">
              {partnership.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
              {partnership.steps.map((step, i) => (
                <span
                  key={step}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-4 py-2 text-[12px] sm:text-[13px] font-semibold text-white"
                >
                  <span className="text-brand-orange">{String(i + 1).padStart(2, "0")}</span>
                  {step}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export function HomeSpecializationsStrip() {
  const items = [...SPECIALIZATIONS, ...SPECIALIZATIONS];

  return (
    <section className="border-y border-brand-navy/8 bg-white py-5 sm:py-6 overflow-hidden">
      <div className="container-x mb-4">
        <p className="text-center text-[11px] uppercase tracking-[0.2em] text-brand-ink/45 font-semibold">
          Industries we serve
        </p>
      </div>
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex min-w-full shrink-0 animate-[marquee_28s_linear_infinite] gap-3 px-2">
          {items.map((s, i) => (
            <span
              key={`${s}-${i}`}
              className="shrink-0 rounded-full border border-brand-navy/10 bg-brand-ivory/80 px-4 py-2 text-[11px] sm:text-[12px] font-medium text-brand-navy whitespace-nowrap"
            >
              {s}
            </span>
          ))}
        </div>
        <div
          className="flex min-w-full shrink-0 animate-[marquee_28s_linear_infinite] gap-3 px-2"
          aria-hidden="true"
        >
          {items.map((s, i) => (
            <span
              key={`dup-${s}-${i}`}
              className="shrink-0 rounded-full border border-brand-navy/10 bg-brand-ivory/80 px-4 py-2 text-[11px] sm:text-[12px] font-medium text-brand-navy whitespace-nowrap"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFounderPreview() {
  return (
    <section className="relative bg-white py-[clamp(3rem,7vw,5.5rem)]">
      <div className="container-x grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
        <div className="order-2 flex flex-col justify-center md:order-1 md:col-span-7">
          <EyebrowLabel>{FOUNDER.eyebrow}</EyebrowLabel>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-[1.12] text-brand-navy text-balance">
            {FOUNDER.heading}
          </h2>
          <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-brand-ink/75 sm:text-[15px]">
            {FOUNDER.bio[0]}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <MagneticButton href="#team" variant="primary">
              Meet Kristie <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="outlineDark">
              Book a call
            </MagneticButton>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[16rem] sm:max-w-[18rem] md:order-2 md:col-span-5 md:mx-0 md:max-w-[19rem] lg:max-w-[21rem]">
          <div className="relative">
            <div
              className="absolute -inset-2 rounded-2xl bg-brand-orange/12 blur-xl"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-brand-navy/10">
              <img
                src={kristiePhoto}
                alt="Kristie Morgan, Founder and CEO of RevEngine-IQ"
                width={420}
                height={525}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_18%] brightness-[1.02] contrast-[1.08] saturate-[1.05]"
              />
            </div>
            <div className="absolute bottom-2.5 right-2.5 rounded-lg bg-brand-navy px-3 py-2 text-white shadow-lg">
              <div className="text-[8px] uppercase tracking-[0.14em] text-white/50 sm:text-[9px]">
                {FOUNDER.title}
              </div>
              <div className="mt-0.5 font-display text-[13px] font-semibold sm:text-sm">
                {FOUNDER.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeRevenueTeaser() {
  return (
    <section className="relative bg-brand-ivory py-[clamp(3.5rem,9vw,7rem)]">
      <div className="container-x">
        <div className="rounded-2xl sm:rounded-3xl border border-brand-navy/10 bg-white p-6 sm:p-10 lg:p-12 shadow-[0_24px_80px_-40px_rgba(16,20,58,0.25)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <SectionReveal>
              <EyebrowLabel>Find Hidden Revenue</EyebrowLabel>
              <h2 className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.5rem)] font-semibold leading-[1.08] text-brand-navy text-balance">
                Your next revenue opportunity may already be inside your CRM.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/70">
                Identify dormant opportunities, stalled deals, follow-up gaps, and expansion
                potential - then recover and accelerate that revenue with a practical plan.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.1} className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <MagneticButton
                href="/#contact"
                variant="primary"
                className="w-full sm:w-auto lg:w-full justify-center"
              >
                Book an Assessment <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="/#contact"
                variant="outlineDark"
                className="w-full sm:w-auto lg:w-full justify-center"
              >
                Request a Revenue Audit
              </MagneticButton>
              <MagneticButton
                href="/services"
                variant="ghost"
                className="w-full sm:w-auto lg:w-full justify-center"
              >
                Explore Our Services
              </MagneticButton>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const ENGAGEMENT_POINTS = [
  "Built around your CRM and sales process",
  "Assessment followed by an implementation roadmap",
  "Optional managed execution after the plan is clear",
  "No guaranteed revenue or closed-deal promises",
] as const;

const MAJOR_SERVICE_ICONS = [Target, Zap, TrendingUp, Route];

export function HomeStatsBanner() {
  return (
    <section className="relative bg-brand-navy py-[clamp(3rem,8vw,5rem)] overflow-hidden">
      <div className="absolute inset-0 opacity-50 bg-[radial-gradient(50rem_25rem_at_10%_0%,#1a1f5c_0%,transparent_60%),radial-gradient(40rem_20rem_at_90%_100%,rgba(244,122,32,0.35)_0%,transparent_60%)]" />
      <div className="container-x relative">
        <SectionReveal className="max-w-2xl mx-auto text-center mb-12">
          <EyebrowLabel>Built for B2B revenue teams</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.08] text-white text-balance">
            Intelligence-first execution with founder-led oversight.
          </h2>
        </SectionReveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          <StatCounter value={35} suffix="+" label="Years of expertise" />
          <StatCounter value={6} label="Core verticals" />
          <StatCounter value={50} label="States served" />
          <StatCounter value={1} label="Business day response" />
        </div>
      </div>
    </section>
  );
}

export function HomeCoreServicesGrid() {
  return (
    <section id="services" className="relative bg-white py-[clamp(3rem,7vw,5.5rem)]">
      <div className="container-x">
        <SectionReveal className="max-w-2xl mx-auto text-center mb-10">
          <EyebrowLabel>What we deliver</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold text-brand-navy text-balance">
            Create, activate, accelerate, and execute revenue pipeline.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/70">
            Four core services - Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and
            Pipeline Execution - that help organizations generate qualified opportunities, accelerate
            sales cycles, and drive predictable revenue growth.
          </p>
        </SectionReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
          {MAJOR_SERVICES.map((service, i) => {
            const Icon = MAJOR_SERVICE_ICONS[i] ?? Sparkles;
            return (
              <SectionReveal key={service.slug} delay={i * 0.06}>
                <a
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-brand-ivory/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/30 hover:shadow-[0_24px_60px_-30px_rgba(16,20,58,0.35)]"
                >
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-navy text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-brand-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-brand-ink/65">
                    {service.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-orange">
                    View packages <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </SectionReveal>
            );
          })}
        </div>
        <SectionReveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <MagneticButton href="/#contact" variant="primary">
            Book an Assessment <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="/services" variant="outlineDark">
            Browse all services
          </MagneticButton>
        </SectionReveal>
      </div>
    </section>
  );
}

export function HomeEngagementSection() {
  return (
    <section id="how-it-works" className="relative bg-brand-ivory py-[clamp(3.5rem,9vw,7rem)]">
      <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <SectionReveal>
          <EyebrowLabel>How it works</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] text-brand-navy text-balance">
            Revenue intelligence before revenue execution.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-brand-ink/70">
            Most providers start with more outreach. We begin by examining where revenue is being
            lost, delayed, overlooked, or inaccurately forecasted - then execute only where it
            creates the most value.
          </p>
          <ul className="mt-6 space-y-3">
            {ENGAGEMENT_POINTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14px] text-brand-ink/75">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="/#contact" variant="primary">
              Book an Assessment <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="/services" variant="outlineDark">
              Explore Our Services
            </MagneticButton>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-brand-orange/10 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-3xl border border-brand-navy/10 bg-white p-8 shadow-[0_30px_80px_-40px_rgba(16,20,58,0.35)]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-brand-orange font-semibold">
                Engagement path
              </p>
              <div className="mt-6 space-y-4">
                {["Assess", "Prioritize", "Plan", "Execute", "Measure"].map((step, i) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-navy text-sm font-semibold text-brand-orange">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="flex-1 border-b border-brand-navy/8 pb-4">
                      <p className="font-display text-lg font-semibold text-brand-navy">{step}</p>
                      <p className="text-[13px] text-brand-ink/55">
                        {i === 0 && "CRM audit & pipeline diagnostics"}
                        {i === 1 && "Rank recoverable opportunities"}
                        {i === 2 && "Blueprint with clear milestones"}
                        {i === 3 && "Recovery, acceleration, or outbound"}
                        {i === 4 && "Pipeline movement & forecast clarity"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export function HomeIndustriesDetail() {
  return (
    <section className="relative bg-brand-ivory py-[clamp(3rem,8vw,5.5rem)]">
      <div className="container-x">
        <SectionReveal className="max-w-2xl mb-10">
          <EyebrowLabel>{INDUSTRIES_CONTENT.eyebrow}</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold text-brand-navy">
            Deep expertise across complex B2B categories.
          </h2>
        </SectionReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES_CONTENT.items.map((item, i) => (
            <SectionReveal key={item.title} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-orange/25 hover:shadow-[0_25px_60px_-30px_rgba(16,20,58,0.3)]">
                <div className="mb-4 h-1 w-10 rounded-full bg-brand-orange transition-all group-hover:w-16" />
                <h3 className="font-display text-lg font-semibold text-brand-navy">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-brand-ink/70">{item.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeTeamSection() {
  return (
    <section id="team" className="relative bg-brand-ivory py-[clamp(4rem,10vw,9rem)]">
      <div className="container-x">
        <SectionReveal className="max-w-2xl mb-12">
          <EyebrowLabel>{TEAM.eyebrow}</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(2rem,5vw,2.75rem)] font-semibold text-brand-navy">
            {TEAM.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/70">{TEAM.description}</p>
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
                <h3 className="font-display text-lg font-semibold text-brand-navy">{member.name}</h3>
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
  );
}

export function HomeFeaturedArticle() {
  const { eyebrow, heading, description, founder, influentialWomen, businessNow } =
    FOUNDER_RECOGNITION;
  const influentialWomenUrl = SITE.influentialWomenArticleUrl.trim();
  const hasInfluentialWomenUrl = influentialWomenUrl.length > 0;

  return (
    <section
      id="founder-recognition"
      className="relative bg-white py-[clamp(2.5rem,6vw,5.5rem)]"
      aria-labelledby="founder-recognition-heading"
    >
      <div className="container-x">
        <SectionReveal className="mx-auto max-w-3xl text-center px-1">
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
          <h2
            id="founder-recognition-heading"
            className="mt-4 sm:mt-5 font-display text-[clamp(1.35rem,4vw,2.25rem)] font-semibold leading-[1.12] text-brand-navy text-balance"
          >
            {heading}
          </h2>
          <p className="mt-3 sm:mt-4 text-[14px] sm:text-[15px] leading-relaxed text-brand-ink/70">
            {description}
          </p>
          <p className="mt-2 sm:mt-3 text-[12px] sm:text-[13px] font-medium text-brand-ink/55">
            {founder.name} · {founder.title} · {founder.company}
          </p>
        </SectionReveal>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Influential Women */}
          <SectionReveal>
            <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-brand-navy/10 bg-brand-ivory/50 shadow-[0_24px_60px_-40px_rgba(16,20,58,0.25)]">
              <div className="relative bg-white px-4 pt-5 sm:px-6 sm:pt-6 md:px-8 md:pt-8">
                <div className="flex flex-col gap-4 min-[480px]:flex-row min-[480px]:items-start min-[480px]:justify-between">
                  <div className="min-w-0 flex-1 order-2 min-[480px]:order-1">
                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-brand-orange">
                      Featured in {influentialWomen.publication}
                    </p>
                    <h3 className="mt-2 sm:mt-3 font-display text-[clamp(1.05rem,3.2vw,1.35rem)] font-semibold leading-snug text-brand-navy text-balance">
                      {influentialWomen.articleTitle}
                    </h3>
                  </div>
                  <img
                    src={influentialWomenBadge}
                    alt={influentialWomen.badgeAlt}
                    width={88}
                    height={88}
                    className="order-1 mx-auto h-16 w-16 shrink-0 object-contain min-[480px]:order-2 min-[480px]:mx-0 min-[480px]:h-[4.5rem] min-[480px]:w-[4.5rem] sm:h-24 sm:w-24"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="mt-3 sm:mt-4 text-[13px] sm:text-[14px] leading-relaxed text-brand-ink/70">
                  {influentialWomen.summary}
                </p>
              </div>

              <div className="mt-4 sm:mt-5 bg-white px-4 sm:px-6 md:px-8">
                <img
                  src={influentialWomenArticle}
                  alt={influentialWomen.articleImageAlt}
                  width={1200}
                  height={1500}
                  className="mx-auto h-auto w-full max-w-full rounded-xl sm:rounded-2xl object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mt-auto flex flex-col gap-3 p-4 sm:p-6 md:p-8">
                {hasInfluentialWomenUrl ? (
                  <a
                    href={influentialWomenUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 sm:px-6 sm:py-3.5 text-[13px] sm:text-[14px] font-semibold text-white transition-all hover:bg-brand-orange-2 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(244,122,32,0.7)]"
                  >
                    {influentialWomen.ctaLabel}{" "}
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <p
                    className="rounded-xl sm:rounded-2xl border border-dashed border-brand-navy/20 bg-white px-3 py-3 sm:px-4 text-center text-[12px] sm:text-[13px] leading-relaxed text-brand-ink/60 break-words"
                    data-config-field="SITE.influentialWomenArticleUrl"
                  >
                    <span className="font-semibold text-brand-navy">
                      {influentialWomen.ctaLabel}
                    </span>
                    <span className="mt-1 block">
                      Article URL pending - set{" "}
                      <code className="rounded bg-brand-navy/5 px-1 py-0.5 text-[11px] sm:text-[12px] break-all">
                        SITE.influentialWomenArticleUrl
                      </code>{" "}
                      in{" "}
                      <code className="rounded bg-brand-navy/5 px-1 py-0.5 text-[11px] sm:text-[12px]">
                        site-content.ts
                      </code>
                      .
                    </span>
                  </p>
                )}
              </div>
            </article>
          </SectionReveal>

          {/* Business Now */}
          <SectionReveal delay={0.08}>
            <article className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-brand-navy/10 bg-gradient-to-br from-brand-navy via-[#151a4a] to-[#0d1030] p-5 sm:p-6 md:p-8 shadow-[0_24px_60px_-40px_rgba(16,20,58,0.45)]">
              <div
                className="absolute inset-0 opacity-30 bg-[radial-gradient(40rem_20rem_at_100%_0%,rgba(244,122,32,0.4)_0%,transparent_60%)]"
                aria-hidden="true"
              />
              <div className="relative flex h-full flex-col">
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-brand-orange">
                  Featured in {businessNow.publication}
                </p>
                <h3 className="mt-3 sm:mt-4 font-display text-[clamp(1.15rem,3.5vw,1.65rem)] font-semibold leading-[1.15] text-white text-balance">
                  {businessNow.articleTitle}
                </h3>
                <p className="mt-3 sm:mt-4 text-[13.5px] sm:text-[14.5px] leading-relaxed text-white/70">
                  {businessNow.summary}
                </p>
                <p className="mt-3 sm:mt-4 text-[12px] sm:text-[13px] font-medium text-white/50">
                  {founder.name} · {founder.title} · {founder.company}
                </p>
                <div className="mt-6 sm:mt-auto sm:pt-8">
                  <a
                    href={SITE.featuredArticle}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 sm:px-6 sm:py-3.5 text-[13px] sm:text-[14px] font-semibold text-white transition-all hover:bg-brand-orange-2 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(244,122,32,0.7)]"
                  >
                    {businessNow.ctaLabel}{" "}
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
