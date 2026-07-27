/** Brand mark + wordmark — typographic logo treatment (not a photo). */
export function BrandLogo({
  onDark = false,
  className = "",
}: {
  onDark?: boolean;
  className?: string;
}) {
  const iq = onDark ? "text-white" : "text-brand-navy";
  const tag = onDark ? "text-white/55" : "text-brand-ink/55";

  return (
    <span className={`inline-flex items-center gap-2.5 leading-none ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col gap-0.5 min-w-0">
        <span className="font-display text-[17px] font-bold tracking-tight whitespace-nowrap">
          <span className="text-brand-orange">RevEngine</span>
          <span className={iq}>-IQ</span>
        </span>
        <span className={`text-[9px] uppercase tracking-[0.16em] font-medium whitespace-nowrap ${tag}`}>
          Driving Revenue Intelligence
        </span>
      </span>
    </span>
  );
}

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* road */}
      <path
        d="M4 56c8-10 16-16 26-18 2-.4 4-.6 6-.6"
        stroke="#10143A"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M6 55c7-9 14-14 23-16"
        stroke="white"
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
        strokeLinecap="round"
      />
      {/* gauge ring */}
      <circle cx="34" cy="28" r="18" stroke="#1AB8B0" strokeWidth="4" />
      <path
        d="M22 38a17 17 0 0 1 24-24"
        stroke="#F47A20"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* bars */}
      <rect x="26" y="30" width="4.5" height="10" rx="1" fill="#10143A" />
      <rect x="32.5" y="24" width="4.5" height="16" rx="1" fill="#10143A" />
      <rect x="39" y="18" width="4.5" height="22" rx="1" fill="#F47A20" />
      {/* needle */}
      <path
        d="M30 36 L48 16"
        stroke="#F47A20"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="30" cy="36" r="2.4" fill="#F47A20" />
    </svg>
  );
}
