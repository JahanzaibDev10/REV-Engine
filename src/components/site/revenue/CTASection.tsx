import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { EyebrowLabel, MagneticButton, SectionReveal } from "../primitives";

type CTASectionProps = {
  id?: string;
  eyebrow?: string;
  heading: string;
  description?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: "light" | "dark" | "navy";
  children?: ReactNode;
};

const VARIANTS = {
  light: {
    section: "bg-brand-ivory",
    heading: "text-brand-navy",
    body: "text-brand-ink/70",
    primary: "primary" as const,
    secondary: "outlineDark" as const,
  },
  dark: {
    section: "bg-white",
    heading: "text-brand-navy",
    body: "text-brand-ink/70",
    primary: "primary" as const,
    secondary: "outlineDark" as const,
  },
  navy: {
    section: "bg-brand-navy",
    heading: "text-white",
    body: "text-white/70",
    primary: "primary" as const,
    secondary: "outline" as const,
  },
};

export function CTASection({
  id,
  eyebrow,
  heading,
  description,
  primaryCta,
  secondaryCta,
  variant = "light",
  children,
}: CTASectionProps) {
  const v = VARIANTS[variant];

  return (
    <section id={id} className={`relative py-[clamp(4rem,10vw,9rem)] ${v.section} overflow-hidden`}>
      {variant === "navy" && (
        <div
          className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(50rem_25rem_at_20%_0%,#1a1f5c_0%,transparent_60%),radial-gradient(37.5rem_18.75rem_at_100%_100%,#F47A20_0%,transparent_65%)]"
          aria-hidden="true"
        />
      )}
      <div className="container-x relative">
        <SectionReveal className="mx-auto max-w-3xl text-center">
          {eyebrow && <EyebrowLabel>{eyebrow}</EyebrowLabel>}
          <h2
            className={`${eyebrow ? "mt-5" : ""} font-display text-[clamp(1.875rem,5vw,3rem)] font-semibold leading-[1.08] text-balance ${v.heading}`}
          >
            {heading}
          </h2>
          {description && (
            <p
              className={`mx-auto mt-5 max-w-2xl text-[clamp(0.9375rem,2vw,1rem)] leading-relaxed ${v.body}`}
            >
              {description}
            </p>
          )}
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <MagneticButton href={primaryCta.href} variant={v.primary} className="w-full sm:w-auto">
              {primaryCta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            {secondaryCta && (
              <MagneticButton
                href={secondaryCta.href}
                variant={v.secondary}
                className="w-full sm:w-auto"
              >
                {secondaryCta.label}
              </MagneticButton>
            )}
          </div>
          {children}
        </SectionReveal>
      </div>
    </section>
  );
}
