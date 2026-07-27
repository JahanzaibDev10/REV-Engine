import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ShieldCheck, MapPin, Award } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import { HOME_HERO, SPECIALIZATIONS } from "@/data/site-content";
import { MagneticButton } from "./primitives";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const { eyebrow, badge, heading, description, supportLine, primaryCta, secondaryCta, stats } =
    HOME_HERO;

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-brand-navy text-white pt-[72px] sm:pt-[80px]"
    >
      <div className="absolute inset-0 -z-0">
        <div className="absolute inset-0 opacity-90 bg-[radial-gradient(1200px_600px_at_15%_-10%,#1a1f5c_0%,transparent_60%),radial-gradient(900px_500px_at_85%_20%,#F47A20_0%,transparent_55%),radial-gradient(1000px_700px_at_50%_110%,#10143A_0%,#0a0d29_70%)]" />
        <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="container-x relative z-10 grid min-h-[calc(100svh-72px)] sm:min-h-[calc(100svh-80px)] grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-12 py-10 sm:py-14 lg:py-16">
        <motion.div style={{ y, opacity }} className="lg:col-span-6 flex flex-col min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse" />
            {badge}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-xs uppercase tracking-[0.22em] text-brand-orange font-semibold"
          >
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-[clamp(2rem,5vw,4.25rem)] font-semibold leading-[1.05] tracking-tight text-balance"
          >
            {heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-xl text-[clamp(0.9375rem,2vw,1.0625rem)] leading-relaxed text-white/70"
          >
            {description}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-4 max-w-xl text-[13px] font-medium leading-relaxed text-white/55 sm:text-[14px]"
          >
            {supportLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-6 flex flex-wrap gap-1.5 sm:gap-2"
          >
            {SPECIALIZATIONS.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/75"
              >
                {s}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
          >
            <MagneticButton href={primaryCta.href} variant="primary" className="w-full sm:w-auto">
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={secondaryCta.href} variant="outline" className="w-full sm:w-auto">
              {secondaryCta.label}
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-lg border-t border-white/10 pt-6"
          >
            {[
              { Icon: MapPin, k: stats[0].k, v: stats[0].v },
              { Icon: Award, k: stats[1].k, v: stats[1].v },
              { Icon: ShieldCheck, k: stats[2].k, v: stats[2].v },
            ].map(({ Icon, k, v }) => (
              <div key={k} className="flex flex-col gap-1.5">
                <Icon className="h-4 w-4 text-brand-orange" strokeWidth={2} />
                <div className="text-[13px] font-semibold text-white">{k}</div>
                <div className="text-[11px] text-white/50 leading-tight">{v}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] transition-transform duration-700 hover:scale-[1.015]">
            <div className="absolute -inset-8 bg-brand-orange/20 blur-3xl -z-10" />
            <img
              src={heroDashboard}
              alt="RevEngine-IQ revenue intelligence dashboard preview"
              width={1600}
              height={1200}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-brand-navy" />
    </section>
  );
}
