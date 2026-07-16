import Link from "next/link";
import { ArrowRight, MonitorPlay } from "lucide-react";
import { CtaTrio } from "@/components/cta-trio";
import { brand } from "@/config/brand";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Subtle background texture — decorative only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.045)_1px,transparent_1px)] bg-[size:56px_56px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-20 pb-14 sm:px-6 sm:pt-28 sm:pb-20">
        <div className="max-w-3xl motion-safe:animate-fade-up">
          <p className="mb-4 text-xs font-semibold tracking-[0.24em] text-glow-400 uppercase">
            Your Own AI Lead Finder
          </p>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Own a Lead-Finding AI Employee Built Around Your Business.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            One private AI employee configured to research, qualify and
            organise prospects for your exact market — complete with evidence,
            opportunity scoring, outreach drafts, scheduled runs and a simple
            human approval system.
          </p>

          <p className="mt-8 text-sm font-medium text-slate-300">
            Buy securely through Stripe, complete the purchase through Flippa,
            or contact me to discuss your requirements first.
          </p>
          <div className="mt-4">
            <CtaTrio align="start" showTerms />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/preview"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 transition-colors hover:text-accent-500"
            >
              <MonitorPlay className="h-4 w-4" aria-hidden="true" />
              View the Dashboard Preview
            </Link>
            <Link
              href="/#included"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              See What the Buyer Receives
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-7 text-xs leading-relaxed font-medium tracking-wide text-slate-500 sm:text-sm">
            {brand.trustLine}
          </p>
        </div>
      </div>
    </div>
  );
}
