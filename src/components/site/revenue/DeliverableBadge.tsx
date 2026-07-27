import type { ReactNode } from "react";
import { FileCheck } from "lucide-react";

type DeliverableBadgeProps = {
  children: ReactNode;
  className?: string;
};

export function DeliverableBadge({ children, className = "" }: DeliverableBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-brand-orange/30 bg-brand-orange/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-orange ${className}`}
    >
      <FileCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
