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
    <section className="relative bg-white py-[clamp(3.5rem,9vw,7rem)]">
      <div className="container-x grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <SectionReveal className="md:col-span-5 order-2 md:order-1">
          <EyebrowLabel>{FOUNDER.eyebrow}</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] text-brand-navy text-balance">
            {FOUNDER.heading}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-brand-ink/75">{FOUNDER.bio[0]}</p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
            <MagneticButton href="/team" variant="primary">
              Meet Kristie <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-brand-navy/20 px-6 py-3.5 text-[14px] font-semibold text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
            >
              Book a call
            </Link>
          </div>
        </SectionReveal>
        <SectionReveal className="md:col-span-7 order-1 md:order-2" delay={0.1}>
          <div className="relative mx-auto max-w-sm md:max-w-none">
            <div
              className="absolute -inset-3 rounded-3xl bg-brand-orange/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl ring-1 ring-brand-navy/10 aspect-[4/5] max-h-[28rem] md:max-h-none">
              <img
                src={kristiePhoto}
                alt="Kristie Morgan, Founder and CEO of RevEngine-IQ"
                width={480}
                height={600}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-4 right-2 sm:-bottom-5 sm:-right-4 rounded-2xl bg-brand-navy px-4 py-3 sm:px-5 sm:py-4 text-white shadow-xl">
              <div className="text-[10px] uppercase tracking-[0.16em] text-white/50">
                {FOUNDER.title}
              </div>
              <div className="mt-1 font-display text-base sm:text-lg font-semibold">
                {FOUNDER.name}
              </div>
            </div>
          </div>
        </SectionReveal>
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
              <EyebrowLabel>Revenue Intelligence & Recovery</EyebrowLabel>
              <h2 className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.5rem)] font-semibold leading-[1.08] text-brand-navy text-balance">
                Your next revenue opportunity may already be inside your CRM.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/70">
                Identify dormant opportunities, stalled deals, and hidden account expansion — then
                recover and accelerate that revenue with a practical plan.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.1} className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <MagneticButton
                href="/solutions"
                variant="primary"
                className="w-full sm:w-auto lg:w-full justify-center"
              >
                Explore Revenue Services <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="/contact"
                variant="outlineDark"
                className="w-full sm:w-auto lg:w-full justify-center"
              >
                Request Pipeline Assessment
              </MagneticButton>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
