import Link from "next/link";
import { ExternalLink, MonitorPlay } from "lucide-react";
import { brand } from "@/config/brand";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.16),transparent_60%)]"
      />
      <div className="relative mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Acquire a Private AI Lead Finder Built for Your Market.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
          One buyer. One configuration. One independent deployment — with
          source code, documentation and {brand.supportPeriod} of defined
          post-sale support included.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={brand.flippaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(37,99,235,0.7)] transition-colors hover:bg-accent-500"
          >
            View the Flippa Listing
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/preview"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-700 bg-panel-800 px-7 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-panel-700"
          >
            <MonitorPlay className="h-4.5 w-4.5" aria-hidden="true" />
            Explore the Preview First
          </Link>
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-xs leading-relaxed text-slate-500">
          {brand.disclosure}
        </p>
      </div>
    </section>
  );
}
