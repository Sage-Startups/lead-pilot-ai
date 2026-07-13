import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PreviewDashboard } from "@/components/preview/preview-dashboard";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Interactive Dashboard Preview",
  description: `Explore the ${brand.productName} operations dashboard with fictional demonstration data — leads, research runs, evidence, outreach drafts and the approval queue.`,
};

export default function PreviewPage() {
  return (
    <>
      <SiteHeader />
      <div className="border-b border-amber-400/25 bg-amber-400/5 px-4 py-2.5 text-center">
        <p className="text-xs leading-relaxed text-amber-200/90">
          Static interactive preview. Every company, metric and link on this
          page is fictional demonstration data — no network calls, no real
          contact details.
        </p>
      </div>
      <main>
        <PreviewDashboard />
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 pb-16 sm:flex-row sm:justify-between sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to the overview
          </Link>
          <a
            href={brand.flippaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-500"
          >
            View the Flippa Listing
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
