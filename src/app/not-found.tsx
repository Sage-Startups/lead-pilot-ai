import Link from "next/link";
import { Compass, MonitorPlay } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[60vh] items-center">
        <div className="mx-auto w-full max-w-2xl px-4 py-20 text-center sm:px-6">
          <p className="font-mono text-sm text-slate-500">404</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            This page isn&apos;t part of the asset.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
            Everything about the sale is reachable from the pages below.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-500"
            >
              <Compass className="h-4.5 w-4.5" aria-hidden="true" />
              Back to the overview
            </Link>
            <Link
              href="/preview"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-700 bg-panel-800 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-panel-700"
            >
              <MonitorPlay className="h-4.5 w-4.5" aria-hidden="true" />
              Dashboard preview
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
