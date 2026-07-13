import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { DemoBadge } from "./demo-badge";

interface BrowserFrameProps {
  /** Fictional address shown in the URL bar. */
  address: string;
  children: ReactNode;
}

/** Polished browser chrome wrapper for dashboard previews. */
export function BrowserFrame({ address, children }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-line-800 bg-panel-900 shadow-[0_24px_60px_-24px_rgba(2,8,23,0.9)]">
      <div className="flex items-center gap-3 border-b border-line-800 bg-panel-800 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-line-800 bg-ink-900 px-3 py-1.5 text-xs text-slate-400">
          <Lock className="h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
          <span className="truncate font-mono">{address}</span>
        </div>
        <DemoBadge className="hidden sm:inline-flex" />
      </div>
      <div className="sm:hidden border-b border-line-800 bg-panel-800 px-4 pb-2.5">
        <DemoBadge />
      </div>
      {children}
    </div>
  );
}
