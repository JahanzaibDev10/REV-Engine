import {
  Search,
  Database,
  RefreshCw,
  Zap,
  Target,
  CalendarCheck,
  Users,
  TrendingUp,
  ClipboardCheck,
  GitBranch,
  LineChart,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/data/revenue-services";
import { DeliverableBadge } from "./DeliverableBadge";
import { MagneticButton } from "../primitives";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "hidden-pipeline-assessment": Search,
  "crm-revenue-audit": Database,
  "revenue-recovery-program": RefreshCw,
  "pipeline-reactivation": Zap,
  "pipeline-acceleration": TrendingUp,
  "b2b-lead-generation": Target,
  "appointment-setting": CalendarCheck,
  "sdr-as-a-service": Users,
  "outbound-pipeline": TrendingUp,
  "revenue-execution-assessment": ClipboardCheck,
  "sales-process-audit": GitBranch,
  "forecast-accuracy-review": LineChart,
  "account-expansion-audit": Layers,
};

type ServiceCardProps = {
  service: ServiceItem;
  index?: number;
};

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.id] ?? Target;
  const listItems = service.reviewAreas ?? service.services ?? service.checklist;

  return (
    <article
      className="premium-card group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-brand-ivory/60 p-[clamp(1.25rem,3vw,1.75rem)] hover:border-brand-orange/25 hover:bg-white hover:shadow-[0_1.875rem_5rem_-2.5rem_rgba(16,20,58,0.45)]"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div
          className="grid h-12 w-12 place-items-center rounded-xl bg-brand-navy text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" strokeWidth={2} />
        </div>
        {service.label && (
          <span className="rounded-full border border-brand-navy/15 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-navy/70">
            {service.label}
          </span>
        )}
      </div>

      <h4 className="font-display text-[clamp(1.125rem,2.5vw,1.375rem)] font-semibold leading-snug text-brand-navy">
        {service.title}
      </h4>
      <p className="mt-3 text-[clamp(0.8125rem,1.8vw,0.90625rem)] leading-relaxed text-brand-ink/70">
        {service.description}
      </p>

      {service.deliverable && (
        <div className="mt-5">
          <DeliverableBadge>{service.deliverable}</DeliverableBadge>
        </div>
      )}

      {service.supportingText && (
        <p className="mt-3 text-[13px] leading-relaxed text-brand-ink/60">
          {service.supportingText}
        </p>
      )}

      {listItems && listItems.length > 0 && (
        <ul
          className="mt-5 space-y-2 border-t border-brand-navy/10 pt-5"
          aria-label={`${service.title} details`}
        >
          {listItems.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[13px] text-brand-ink/75">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {service.quote && (
        <blockquote className="mt-5 rounded-xl border-l-2 border-brand-orange bg-white/80 px-4 py-3 text-[13.5px] italic leading-relaxed text-brand-navy/85">
          "{service.quote}"
        </blockquote>
      )}

      {service.cta && (
        <div className="mt-auto pt-6">
          <MagneticButton
            href={service.cta.href}
            variant="ghost"
            className="!px-0 !py-0 !shadow-none hover:!bg-transparent"
          >
            {service.cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      )}
    </article>
  );
}
