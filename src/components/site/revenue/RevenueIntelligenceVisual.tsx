import { useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  CircleDot,
  Database,
  TrendingUp,
} from "lucide-react";

const PIPELINE_STAGES = [
  { label: "Prospect", width: "100%", active: true },
  { label: "Qualified", width: "78%", active: true },
  { label: "Proposal", width: "52%", active: true },
  { label: "Stalled", width: "34%", active: false, warning: true },
  { label: "Closed", width: "18%", active: true },
];

export function RevenueIntelligenceVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative w-full max-w-[min(100%,32rem)] justify-self-center lg:justify-self-end"
      aria-hidden="true"
    >
      <div className="absolute -inset-[6%] rounded-[clamp(1.25rem,3vw,1.75rem)] bg-brand-orange/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[clamp(1.25rem,3vw,1.75rem)] border border-brand-navy/10 bg-white shadow-[0_1.875rem_5rem_-2.5rem_rgba(16,20,58,0.4)]">
        {/* Dashboard header */}
        <div className="flex items-center justify-between border-b border-brand-navy/8 bg-brand-ivory/80 px-[clamp(1rem,2.5vw,1.25rem)] py-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-brand-navy" strokeWidth={2} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-navy/70">
              CRM Intelligence
            </span>
          </div>
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-orange/80" />
            <span className="h-2 w-2 rounded-full bg-brand-navy/20" />
            <span className="h-2 w-2 rounded-full bg-brand-navy/20" />
          </div>
        </div>

        <div className="space-y-4 p-[clamp(1rem,2.5vw,1.25rem)]">
          {/* KPI row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-brand-navy/8 bg-brand-ivory/50 p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-ink/50">
                  Recovery potential
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" strokeWidth={2} />
              </div>
              <div className="mt-1 font-display text-[clamp(1.375rem,4vw,1.75rem)] font-semibold text-brand-navy">
                24<span className="text-brand-orange">%</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-700">
                <ArrowUpRight className="h-3 w-3" /> Dormant pipeline
              </div>
            </div>
            <div className="rounded-xl border border-amber-200/80 bg-amber-50/80 p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-800/60">
                  Stalled deals
                </span>
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" strokeWidth={2} />
              </div>
              <div className="mt-1 font-display text-[clamp(1.375rem,4vw,1.75rem)] font-semibold text-amber-900">
                17
              </div>
              <div className="mt-1 text-[10px] text-amber-700/80">60–180 days inactive</div>
            </div>
          </div>

          {/* Pipeline stages */}
          <div className="rounded-xl border border-brand-navy/8 bg-white p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-ink/50">
                Pipeline stages
              </span>
              <BarChart3 className="h-3.5 w-3.5 text-brand-navy/40" strokeWidth={2} />
            </div>
            <div className="space-y-2.5">
              {PIPELINE_STAGES.map((stage) => (
                <div key={stage.label} className="flex items-center gap-2">
                  <span className="w-[4.5rem] shrink-0 text-[10px] text-brand-ink/55">
                    {stage.label}
                  </span>
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-brand-navy/8">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        stage.warning ? "bg-amber-400" : "bg-brand-navy"
                      } ${!reduceMotion ? "animate-[growBar_1.2s_ease-out_forwards]" : ""}`}
                      style={{ width: stage.width }}
                    />
                  </div>
                  {stage.warning && (
                    <CircleDot className="h-3 w-3 shrink-0 text-amber-500" strokeWidth={2.5} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Dormant opportunities */}
          <div className="rounded-xl border border-brand-orange/20 bg-brand-orange/5 p-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-orange">
              Dormant opportunities
            </div>
            <div className="mt-2 space-y-2">
              {["Enterprise SaaS · Stalled", "Healthcare · Dormant", "Pro Services · Aging"].map(
                (opp) => (
                  <div
                    key={opp}
                    className="flex items-center justify-between rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px]"
                  >
                    <span className="text-brand-ink/75">{opp}</span>
                    <span className="rounded-full bg-brand-orange/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-brand-orange">
                      Reactivate
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
