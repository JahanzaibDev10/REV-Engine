import { Link } from "@tanstack/react-router";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";

export function SectionReveal({
  children,
  className,
  delay = 0,
  instant = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Skip scroll animation — content is visible immediately */
  instant?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px", amount: 0.05 });
  const variants: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: instant ? 0 : 0.35, ease: [0.22, 1, 0.36, 1], delay: instant ? 0 : delay },
    },
  };

  if (instant) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}


export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline" | "outlineDark";
  className?: string;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14.5px] font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const styles: Record<string, string> = {
    primary:
      "bg-brand-orange text-white hover:bg-brand-orange-2 shadow-[0_10px_30px_-10px_rgba(244,122,32,0.55)] hover:shadow-[0_16px_40px_-10px_rgba(244,122,32,0.7)] hover:-translate-y-0.5",
    outline:
      "border border-white/25 text-white hover:bg-white/10 hover:border-white/45 hover:-translate-y-0.5",
    outlineDark:
      "border border-brand-navy/20 text-brand-navy hover:bg-brand-navy hover:text-white hover:border-brand-navy hover:-translate-y-0.5",
    ghost: "text-brand-navy hover:text-brand-orange",
  };

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="inline-block"
    >
      <span className={`${base} ${styles[variant]} ${className}`}>{children}</span>
    </motion.div>
  );

  if (href) {
    const isHash = href.startsWith("#");
    const isRoute = href.startsWith("/");
    const hashIndex = href.indexOf("#");
    const hasPathHash = isRoute && hashIndex > 0;
    const routePath = hasPathHash ? href.slice(0, hashIndex) : href;
    const routeHash = hasPathHash ? href.slice(hashIndex + 1) : undefined;

    if (isRoute) {
      return (
        <Link to={routePath} hash={routeHash} onClick={onClick}>
          {inner}
        </Link>
      );
    }

    return (
      <a
        href={href}
        onClick={(e) => {
          if (isHash) {
            e.preventDefault();
            document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          onClick?.();
        }}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className="inline-block">
      {inner}
    </button>
  );
}

export function StatCounter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const display = useTransform(spring, (latest) => Math.round(latest).toLocaleString());
  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline gap-1">
        <motion.span
          ref={ref}
          className="font-display text-5xl md:text-6xl font-semibold tracking-tight text-white"
        >
          {display}
        </motion.span>
        <span className="font-display text-3xl md:text-4xl font-semibold text-brand-orange">
          {suffix}
        </span>
      </div>
      <span className="mt-3 text-sm uppercase tracking-[0.15em] text-white/60">{label}</span>
    </div>
  );
}

export function EyebrowLabel({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-brand-orange font-semibold">
      <span className="h-px w-8 bg-brand-orange" />
      {children}
    </div>
  );
}
