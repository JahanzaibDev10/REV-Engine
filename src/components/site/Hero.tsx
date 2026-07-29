import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ShieldCheck, MapPin, Award } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import { HOME_HERO, SPECIALIZATIONS } from "@/data/site-content";
import { MagneticButton } from "./primitives";

function useIsDesktop(minWidth = 1024) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [minWidth]);

  return isDesktop;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 120 : 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, isDesktop ? 0.3 : 1]);
  const { eyebrow, badge, heading, description, supportLine, primaryCta, secondaryCta, stats } =
    HOME_HERO;

  const statItems = [
    { Icon: MapPin, k: stats[0].k, v: stats[0].v },
    { Icon: Award, k: stats[1].k, v: stats[1].v },
    { Icon: ShieldCheck, k: stats[2].k, v: stats[2].v },
  ];

  return (
    <section
      ref={ref}
      className="relative isolate overflow-x-clip bg-brand-navy text-white pt-[72px] sm:pt-[80px]"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 opacity-90 bg-[radial-gradient(1200px_600px_at_15%_-10%,#1a1f5c_0%,transparent_60%),radial-gradient(900px_500px_at_85%_20%,#F47A20_0%,transparent_55%),radial-gradient(1000px_700px_at_50%_110%,#10143A_0%,#0a0d29_70%)]" />
        <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="container-x relative z-10 grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-8 sm:gap-10 lg:gap-12 py-8 sm:py-12 lg:py-16 lg:min-h-[calc(100svh-80px)]">
        <motion.div
          style={isDesktop ? { y, opacity } : undefined}
          className="relative z-20 order-1 lg:col-span-6 flex flex-col min-w-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white/80"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange animate-pulse" />
            <span className="truncate">{badge}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-4 sm:mt-5 text-xs uppercase tracking-[0.22em] text-brand-orange font-semibold"
          >
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 sm:mt-4 font-display text-[clamp(1.85rem,6vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-white text-balance"
          >
            {heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-4 sm:mt-5 max-w-xl text-[clamp(0.9375rem,2.4vw,1.125rem)] font-normal leading-relaxed text-white/80"
          >
            {description}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-3 sm:mt-4 max-w-xl text-[13px] font-medium leading-relaxed text-white/55 sm:text-[14px]"
          >
            {supportLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-5 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2"
          >
            {SPECIALIZATIONS.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/15 bg-white/5 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-medium text-white/75"
              >
                {s}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
          >
            <MagneticButton href={primaryCta.href} variant="primary" className="w-full sm:w-auto">
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={secondaryCta.href} variant="outline" className="w-full sm:w-auto">
              {secondaryCta.label}
            </MagneticButton>
          </motion.div>

          {/* Desktop stats stay with copy */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10 hidden lg:grid grid-cols-3 gap-6 max-w-lg border-t border-white/10 pt-6"
          >
            {statItems.map(({ Icon, k, v }) => (
              <div key={k} className="flex flex-col gap-1.5">
                <Icon className="h-4 w-4 text-brand-orange" strokeWidth={2} />
                <div className="text-[13px] font-semibold text-white">{k}</div>
                <div className="text-[11px] text-white/50 leading-tight">{v}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 order-2 lg:col-span-6 w-full min-w-0"
        >
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)]">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/20 blur-3xl"
              aria-hidden="true"
            />
            <img
              src={heroDashboard}
              alt="RevEngine-IQ revenue intelligence dashboard preview"
              width={1600}
              height={1200}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Mobile/tablet stats below the image so icons never sit under it */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="relative z-20 order-3 grid grid-cols-1 min-[420px]:grid-cols-3 gap-5 sm:gap-6 border-t border-white/10 pt-6 lg:hidden"
        >
          {statItems.map(({ Icon, k, v }) => (
            <div key={k} className="flex flex-col gap-1.5 min-w-0">
              <Icon className="h-4 w-4 shrink-0 text-brand-orange" strokeWidth={2} />
              <div className="text-[13px] font-semibold text-white">{k}</div>
              <div className="text-[11px] text-white/50 leading-tight">{v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-b from-transparent to-brand-navy"
        aria-hidden="true"
      />
    </section>
  );
}
