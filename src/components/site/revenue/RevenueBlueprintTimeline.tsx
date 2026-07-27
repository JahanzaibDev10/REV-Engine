type TimelinePhase = {
  days: string;
  label: string;
};

type RevenueBlueprintTimelineProps = {
  phases: readonly TimelinePhase[];
  deliverable: string;
  supportingText: string;
};

export function RevenueBlueprintTimeline({
  phases,
  deliverable,
  supportingText,
}: RevenueBlueprintTimelineProps) {
  return (
    <div className="mt-10">
      <div className="rounded-2xl border border-white/15 bg-white/5 p-[clamp(1.25rem,3vw,2rem)] backdrop-blur-sm">
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-orange">
          Main deliverable
        </div>
        <div className="mt-2 font-display text-[clamp(1.25rem,3vw,1.625rem)] font-semibold text-white">
          {deliverable}
        </div>
        <p className="mt-3 max-w-2xl text-[clamp(0.875rem,2vw,0.9375rem)] leading-relaxed text-white/70">
          {supportingText}
        </p>
      </div>

      <div className="relative mt-10">
        <div
          className="pointer-events-none absolute left-[8%] right-[8%] top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent md:block"
          aria-hidden="true"
        />
        <ol
          className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
          aria-label="Revenue Recovery Blueprint timeline"
        >
          {phases.map((phase, i) => (
            <li
              key={phase.days}
              className="relative rounded-2xl border border-white/10 bg-brand-navy-2/80 p-[clamp(1rem,2.5vw,1.5rem)] text-center transition-colors hover:border-brand-orange/30"
            >
              <div
                className="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-full bg-brand-orange text-sm font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </div>
              <div className="font-display text-[clamp(1rem,2.5vw,1.125rem)] font-semibold text-white">
                {phase.days}
              </div>
              <p className="mt-2 text-[clamp(0.8125rem,1.8vw,0.875rem)] text-white/65">
                {phase.label}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
