import type { ReactNode } from "react";
import { ScrollText } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

interface LegalPageProps {
  title: string;
  updated: string;
  children: ReactNode;
}

/** Shared shell for the placeholder legal pages. */
export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <>
      <SiteHeader />
      <main>
        <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-glow-400 uppercase">
            <ScrollText className="h-4 w-4" aria-hidden="true" />
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>

          <div className="mt-6 rounded-lg border border-amber-400/30 bg-amber-400/5 px-4 py-3">
            <p className="text-sm leading-relaxed text-amber-200/90">
              <strong>Placeholder for legal review.</strong> This template was
              prepared by the seller and has not yet been reviewed by a
              qualified solicitor. Replace or approve it with professional
              legal advice before relying on it.
            </p>
          </div>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-300 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_li]:text-slate-400">
            {children}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
