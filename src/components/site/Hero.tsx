import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ShieldCheck, MapPin, Award } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import { MagneticButton } from "./primitives";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-brand-navy text-white pt-[72px]"
    >
      {/* mesh gradient */}
      <div className="absolute inset-0 -z-0">
        <div className="absolute inset-0 opacity-90 bg-[radial-gradient(1200px_600px_at_15%_-10%,#1a1f5c_0%,transparent_60%),radial-gradient(900px_500px_at_85%_20%,#F47A20_0%,transparent_55%),radial-gradient(1000px_700px_at_50%_110%,#10143A_0%,#0a0d29_70%)]" />
        <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="container-x relative z-10 grid min-h-[calc(100svh-72px)] grid-cols-1 lg:grid-cols-12 items-center gap-12 py-16">
        <motion.div
          style={{ y, opacity }}
          className="lg:col-span-6 flex flex-col"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse" />
            B2B Revenue Growth · Nationwide
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[44px] sm:text-[56px] lg:text-[68px] font-semibold leading-[1.02] tracking-tight text-balance"
          >
            Accelerate your sales pipeline with{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-brand-orange">intelligent</span>
              <span className="absolute inset-x-0 bottom-1 h-3 bg-brand-orange/15 -z-0 blur-sm" />
            </span>{" "}
            lead generation.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/70"
          >
            RevEngine-IQ is the revenue intelligence consultancy for B2B companies serious about growth — from qualified pipeline to booked meetings to closed revenue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#contact" variant="primary">
              Book Your Discovery Call
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#services" variant="outline">Explore Services</MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 grid grid-cols-3 gap-6 max-w-lg border-t border-white/10 pt-6"
          >
            {[
              { Icon: MapPin, k: "Lillington, NC", v: "Serving nationwide" },
              { Icon: Award, k: "25+ years", v: "Combined sales exp." },
              { Icon: ShieldCheck, k: "B2B focused", v: "Tech · Health · Pro" },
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
          {/* floating stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="absolute -left-3 sm:-left-8 top-8 rounded-xl bg-white/95 backdrop-blur-xl p-4 shadow-xl ring-1 ring-black/5 cursor-default"
          >
            <div className="text-[10px] uppercase tracking-[0.15em] text-brand-ink/60">Pipeline value</div>
            <div className="mt-1 font-display text-2xl font-semibold text-brand-navy">$24.6M</div>
            <div className="text-[11px] text-brand-orange font-semibold">▲ 32% QoQ</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="absolute -right-3 sm:-right-6 bottom-8 rounded-xl bg-brand-navy-2/90 backdrop-blur-xl p-4 shadow-xl ring-1 ring-white/10 cursor-default"
          >
            <div className="text-[10px] uppercase tracking-[0.15em] text-white/50">Meetings booked</div>
            <div className="mt-1 font-display text-2xl font-semibold text-white">328</div>
            <div className="text-[11px] text-brand-orange font-semibold">this quarter</div>
          </motion.div>
        </motion.div>
      </div>

      {/* bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-brand-navy" />
    </section>
  );
}