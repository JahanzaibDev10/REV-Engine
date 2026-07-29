import { motion } from "framer-motion";
import { useState } from "react";
import {
  Target,
  CalendarCheck,
  TrendingUp,
  Search,
  Compass,
  Rocket,
  Gauge,
  Cpu,
  Stethoscope,
  Briefcase,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Quote,
  ArrowRight,
  CheckCircle2,
  Linkedin,
} from "lucide-react";
import kristiePhoto from "@/assets/kristie-morgan.jpg";
import { FOUNDER, ABOUT_CONTENT } from "@/data/site-content";
import { EyebrowLabel, MagneticButton, SectionReveal, StatCounter } from "./primitives";

/* ---------- About ---------- */
export function About({ compact = false }: { compact?: boolean }) {
  const { eyebrow, heading, intro, differentiators, partnership } = ABOUT_CONTENT;

  return (
    <section id="about" className="relative bg-brand-ivory py-[clamp(4rem,10vw,9rem)]">
      <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <SectionReveal className="lg:col-span-6">
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05] text-brand-navy text-balance">
            {heading}
          </h2>
          <p className="mt-6 text-[clamp(0.9375rem,2vw,1.03125rem)] leading-relaxed text-brand-ink/75 max-w-xl">
            {intro}
          </p>
          <ul className="mt-8 space-y-3.5">
            {differentiators.map((t) => (
              <li key={t} className="flex items-start gap-3 text-[15px] text-brand-ink">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                  strokeWidth={2}
                />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          {!compact && (
            <MagneticButton href="#about" variant="ghost" className="mt-8 !px-0">
              Learn more about us <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          )}
        </SectionReveal>

        <SectionReveal className="lg:col-span-6" delay={0.1}>
          <div className="grid grid-cols-2 gap-5">
            {[
              { k: "35+", l: "Years combined expertise" },
              { k: "6", l: "Core industry verticals" },
              { k: "50", l: "States served nationwide", suffix: "" },
              { k: "1", l: "Business day response time" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-brand-navy/10 bg-white p-6 shadow-[0_1px_2px_rgba(16,20,58,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-30px_rgba(16,20,58,0.35)]"
              >
                <div className="font-display text-4xl font-semibold text-brand-navy">{s.k}</div>
                <div className="mt-3 text-[13px] leading-snug text-brand-ink/60">{s.l}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-brand-navy p-6 text-white">
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/50">
              {partnership.title}
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-white/85">
              {partnership.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-orange">
              {partnership.steps.map((step, i) => (
                <span key={step} className="flex items-center gap-2">
                  {step}
                  {i < partnership.steps.length - 1 && <span className="text-white/30">→</span>}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const SERVICES = [
  {
    Icon: Target,
    title: "Pipeline Creation",
    desc: "Pipeline Creation is the development of new sales opportunities through proactive prospect identification and engagement.",
    features: ["Prospect list building", "Multi-channel outreach", "First meetings booked"],
  },
  {
    Icon: CalendarCheck,
    title: "Pipeline Activation",
    desc: "Pipeline Activation transforms potential buyers into qualified sales opportunities through engagement, qualification, and meaningful sales conversations.",
    features: ["Qualification calls", "Discovery conversations", "Meeting scheduling"],
  },
  {
    Icon: TrendingUp,
    title: "Pipeline Acceleration",
    desc: "Pipeline Acceleration helps qualified opportunities advance through the sales process more efficiently, increasing pipeline velocity and revenue potential.",
    features: ["Appointment setting", "Follow-up campaigns", "Opportunity nurturing"],
  },
  {
    Icon: Rocket,
    title: "Pipeline Execution",
    desc: "Pipeline Execution is the disciplined delivery of sales and prospecting activities that transform pipeline strategy into measurable revenue results.",
    features: ["SDR execution", "CRM management", "Performance reporting"],
  },
];

export function Services({ compact = false }: { compact?: boolean }) {
  return (
    <section id="services" className="relative bg-white py-[clamp(4rem,10vw,9rem)]">
      <div className="container-x">
        <SectionReveal className="max-w-2xl">
          <EyebrowLabel>Our Solutions</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05] text-brand-navy text-balance">
            We don't just book appointments. We create, activate, accelerate, and execute revenue
            pipeline.
          </h2>
          <p className="mt-5 text-[16px] text-brand-ink/70">
            RevEngine-IQ provides Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and
            Pipeline Execution services that help organizations generate qualified opportunities,
            accelerate sales cycles, and drive predictable revenue growth.
          </p>
        </SectionReveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 0.08}>
              <div className="group relative h-full rounded-2xl border border-brand-navy/10 bg-brand-ivory/60 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_30px_80px_-40px_rgba(16,20,58,0.45)] hover:border-brand-orange/30">
                <div className="mb-8 grid h-12 w-12 place-items-center rounded-xl bg-brand-navy text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                  <s.Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="font-display text-[22px] font-semibold text-brand-navy">
                  {s.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-brand-ink/70">{s.desc}</p>
                <ul className="mt-6 space-y-2 border-t border-brand-navy/10 pt-5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[13px] text-brand-ink/75">
                      <span className="h-1 w-1 rounded-full bg-brand-orange" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>
        {compact && (
          <SectionReveal className="mt-10">
            <MagneticButton href="#revenue-portfolio" variant="ghost" className="!px-0">
              Explore revenue intelligence services <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </SectionReveal>
        )}
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
const STEPS = [
  {
    Icon: Search,
    k: "01",
    title: "Analyze",
    desc: "We audit your ICP, funnel, and revenue signals to find the biggest levers first.",
  },
  {
    Icon: Compass,
    k: "02",
    title: "Strategize",
    desc: "A tailored playbook - channels, messaging, cadences, and measurement all in one plan.",
  },
  {
    Icon: Rocket,
    k: "03",
    title: "Execute",
    desc: "Our senior team runs the motion, from outbound to booked meetings, with weekly reporting.",
  },
  {
    Icon: Gauge,
    k: "04",
    title: "Optimize",
    desc: "Continuous tuning against pipeline data - because a revenue engine is never 'done'.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative bg-brand-ivory py-28 md:py-36">
      <div className="container-x">
        <SectionReveal className="max-w-2xl">
          <EyebrowLabel>How it works</EyebrowLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold leading-[1.05] text-brand-navy text-balance">
            A disciplined path from insight to revenue.
          </h2>
        </SectionReveal>

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-[42px] hidden lg:block">
            <div className="mx-auto h-px w-full max-w-full bg-gradient-to-r from-transparent via-brand-navy/20 to-transparent" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <SectionReveal key={s.k} delay={i * 0.1}>
                <div className="group relative flex flex-col rounded-2xl bg-white p-7 border border-brand-navy/10 h-full transition-all hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(16,20,58,0.35)]">
                  <div className="relative mb-6 flex items-center justify-between">
                    <div className="grid h-[88px] w-[88px] place-items-center rounded-full bg-brand-navy text-white ring-8 ring-brand-ivory">
                      <s.Icon className="h-6 w-6 text-brand-orange" strokeWidth={2} />
                    </div>
                    <span className="font-display text-4xl font-semibold text-brand-navy/10">
                      {s.k}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-brand-navy">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-brand-ink/65">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Industries carousel ---------- */
const INDUSTRIES = [
  {
    Icon: Cpu,
    title: "Technology & SaaS",
    desc: "Complex sales cycles, technical buyers, competitive markets.",
  },
  {
    Icon: Stethoscope,
    title: "Healthcare",
    desc: "Long procurement, compliance-aware outreach, senior stakeholders.",
  },
  {
    Icon: Briefcase,
    title: "Professional Services",
    desc: "Consultative selling, referral engines, high-trust positioning.",
  },
  {
    Icon: Sparkles,
    title: "Startups & Scale-ups",
    desc: "Founder-led motion, first repeatable playbook, board-ready pipeline.",
  },
];

export function Industries({ compact = false }: { compact?: boolean }) {
  const [idx, setIdx] = useState(0);
  const move = (d: number) => setIdx((v) => (v + d + INDUSTRIES.length) % INDUSTRIES.length);

  return (
    <section id="industries" className="relative bg-white py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionReveal className="max-w-2xl">
            <EyebrowLabel>Industries served</EyebrowLabel>
            <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold leading-[1.05] text-brand-navy text-balance">
              Purpose-built for complex B2B categories.
            </h2>
          </SectionReveal>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => move(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/15 text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => move(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/15 text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop grid tiles */}
        <div className="mt-14 hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES.map((it, i) => {
            const active = i === idx;
            return (
              <button
                key={it.title}
                onClick={() => setIdx(i)}
                className={`group text-left relative overflow-hidden rounded-2xl p-7 transition-all duration-500 border ${
                  active
                    ? "bg-brand-navy text-white border-brand-navy shadow-[0_30px_80px_-30px_rgba(16,20,58,0.5)] -translate-y-1"
                    : "bg-brand-ivory/60 border-brand-navy/10 hover:-translate-y-1 hover:bg-brand-ivory"
                }`}
              >
                <div
                  className={`mb-8 grid h-12 w-12 place-items-center rounded-xl transition-colors ${active ? "bg-brand-orange text-white" : "bg-brand-navy text-brand-orange"}`}
                >
                  <it.Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3
                  className={`font-display text-lg font-semibold ${active ? "text-white" : "text-brand-navy"}`}
                >
                  {it.title}
                </h3>
                <p
                  className={`mt-3 text-[13.5px] leading-relaxed ${active ? "text-white/70" : "text-brand-ink/65"}`}
                >
                  {it.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Mobile swipe */}
        <div className="mt-10 md:hidden overflow-x-auto snap-x snap-mandatory overscroll-x-contain">
          <div className="flex gap-4 pb-1">
            {INDUSTRIES.map((it) => (
              <div
                key={it.title}
                className="snap-start shrink-0 w-[min(82%,20rem)] rounded-2xl bg-brand-ivory p-6 border border-brand-navy/10"
              >
                <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-brand-navy text-brand-orange">
                  <it.Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="font-display text-lg font-semibold text-brand-navy">{it.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-brand-ink/70">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
        {compact && (
          <SectionReveal className="mt-10">
            <MagneticButton href="#industries" variant="ghost" className="!px-0">
              View all industries & clients <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </SectionReveal>
        )}
      </div>
    </section>
  );
}
export function Results() {
  return (
    <section id="results" className="relative bg-brand-navy py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(800px_400px_at_20%_0%,#1a1f5c_0%,transparent_60%),radial-gradient(600px_300px_at_100%_100%,#F47A20_0%,transparent_65%)]" />
      <div className="container-x relative">
        <SectionReveal className="max-w-2xl">
          <EyebrowLabel>Results that compound</EyebrowLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold leading-[1.05] text-white text-balance">
            Predictable pipeline. Meetings that matter. Revenue you can forecast.
          </h2>
        </SectionReveal>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          <StatCounter value={32} suffix="%" label="Avg. pipeline lift" />
          <StatCounter value={328} label="Meetings booked / qtr" />
          <StatCounter value={2.4} suffix="x" label="SDR conversion gain" />
          <StatCounter value={95} suffix="%" label="Client retention" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials carousel ---------- */
const TESTIMONIALS = [
  {
    quote:
      "RevEngine-IQ rebuilt our outbound motion in a quarter. We finally have a pipeline our board trusts.",
    name: "VP of Sales",
    role: "SaaS platform, Series B",
  },
  {
    quote:
      "Kristie's team treats our revenue like it's their own. The meetings they book actually turn into deals.",
    name: "Chief Revenue Officer",
    role: "Healthcare technology",
  },
  {
    quote:
      "Senior thinking, senior execution. It felt like adding a fractional CRO - not another vendor.",
    name: "Founder",
    role: "Professional services firm",
  },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const move = (d: number) => setIdx((v) => (v + d + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="relative bg-brand-ivory py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionReveal className="max-w-2xl">
            <EyebrowLabel>Voice of the client</EyebrowLabel>
            <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold leading-[1.05] text-brand-navy text-balance">
              Trusted by revenue leaders who need to hit the number.
            </h2>
          </SectionReveal>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => move(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/15 text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => move(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/15 text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => {
            const active = i === idx;
            return (
              <motion.div
                key={i}
                animate={{ scale: active ? 1 : 0.97, opacity: active ? 1 : 0.7 }}
                transition={{ duration: 0.4 }}
                className={`rounded-2xl p-8 border transition-all ${active ? "bg-brand-navy text-white border-brand-navy shadow-[0_30px_80px_-30px_rgba(16,20,58,0.5)]" : "bg-white border-brand-navy/10"}`}
              >
                <Quote
                  className={`h-6 w-6 ${active ? "text-brand-orange" : "text-brand-navy/30"}`}
                />
                <p
                  className={`mt-5 text-[16px] leading-relaxed ${active ? "text-white/90" : "text-brand-ink/80"}`}
                >
                  "{t.quote}"
                </p>
                <div
                  className={`mt-8 pt-6 border-t ${active ? "border-white/15" : "border-brand-navy/10"}`}
                >
                  <div
                    className={`text-[13px] font-semibold ${active ? "text-white" : "text-brand-navy"}`}
                  >
                    {t.name}
                  </div>
                  <div
                    className={`text-[12px] mt-0.5 ${active ? "text-white/60" : "text-brand-ink/55"}`}
                  >
                    {t.role}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Founder Bio ---------- */
export function Founder() {
  return (
    <section id="founder" className="relative bg-white py-[clamp(3.5rem,8vw,6rem)]">
      <div className="container-x grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="mx-auto w-full max-w-[16rem] sm:max-w-[18rem] lg:col-span-4 lg:mx-0 lg:max-w-[20rem]">
          <div className="relative group">
            <div className="absolute -inset-2 rounded-2xl bg-brand-orange/15 blur-xl -z-10" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-brand-navy/10 bg-[#E4E6EB]">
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

        <div className="flex flex-col justify-center lg:col-span-8">
          <EyebrowLabel>{FOUNDER.eyebrow}</EyebrowLabel>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,3.5vw,2.35rem)] font-semibold leading-[1.12] text-brand-navy text-balance">
            {FOUNDER.heading}
          </h2>
          {FOUNDER.bio.map((p) => (
            <p
              key={p.slice(0, 24)}
              className="mt-4 text-[14px] leading-relaxed text-brand-ink/75 sm:text-[15px] max-w-xl"
            >
              {p}
            </p>
          ))}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-lg">
            {FOUNDER.stats.map((s) => (
              <div key={s.l} className="border-l-2 border-brand-orange pl-3">
                <div className="font-display text-lg font-semibold text-brand-navy sm:text-xl">
                  {s.k}
                </div>
                <div className="text-[11px] uppercase tracking-[0.12em] text-brand-ink/55 mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="#contact" variant="primary">
              Talk with Kristie <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <a
              href="https://www.linkedin.com/in/kristie-morgan/?skipRedirect=true"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kristie Morgan on LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-navy/15 text-brand-navy transition-all duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white hover:scale-105"
            >
              <Linkedin className="h-5 w-5" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
