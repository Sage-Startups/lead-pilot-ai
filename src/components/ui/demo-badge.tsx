import { FlaskConical } from "lucide-react";
import { brand } from "@/config/brand";

/** Persistent badge marking every piece of fictional dashboard content. */
export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-amber-300 uppercase ${className}`}
    >
      <FlaskConical className="h-3 w-3" aria-hidden="true" />
      {brand.demoBadgeLabel}
    </span>
  );
}
