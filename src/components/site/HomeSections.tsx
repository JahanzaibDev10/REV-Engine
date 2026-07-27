import { Link } from "@tanstack/react-router";
import { ArrowRight, Target, Shield, TrendingUp, Users, Zap, BarChart3 } from "lucide-react";
import kristiePhoto from "@/assets/kristie-morgan.jpg";
import { ABOUT_CONTENT, FOUNDER, SPECIALIZATIONS } from "@/data/site-content";
import { EyebrowLabel, MagneticButton, SectionReveal } from "./primitives";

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
          <MagneticButton href="/about" variant="ghost" className="mt-8 !px-0">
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
  return (
    <section className="border-y border-brand-navy/8 bg-white py-6 sm:py-8">
      <div className="container-x">
        <p className="text-center text-[11px] uppercase tracking-[0.2em] text-brand-ink/45 font-semibold mb-4">
          Industries we serve
        </p>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {SPECIALIZATIONS.map((s) => (
            <span
              key={s}
              className="rounded-full border border-brand-navy/10 bg-brand-ivory/80 px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[12px] font-medium text-brand-navy"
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
            <MagneticButton href="/team" variant="primary">
              Meet Kristie <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-brand-navy/20 px-6 py-3 text-[13px] font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white sm:text-[14px]"
            >
              Book a call
            </Link>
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
                potential — then recover and accelerate that revenue with a practical plan.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.1} className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <MagneticButton
                href="/solutions#revenue-portfolio"
                variant="primary"
                className="w-full sm:w-auto lg:w-full justify-center"
              >
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="/contact"
                variant="outlineDark"
                className="w-full sm:w-auto lg:w-full justify-center"
              >
                Request a Revenue Assessment
              </MagneticButton>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
