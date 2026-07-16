import { CreditCard, ExternalLink, MessageSquare } from "lucide-react";
import { brand } from "@/config/brand";

interface CtaTrioProps {
  /** Horizontal alignment of the button row and notes. */
  align?: "start" | "center";
  /** Show the one-time-purchase terms note beneath the buttons. */
  showTerms?: boolean;
}

/**
 * The three purchase-path actions, shown in the hero and the final CTA:
 * Buy Direct (primary, Stripe-hosted Payment Link), View Flippa Listing
 * (secondary) and Contact for More Information (outline, scrolls to the
 * contact form). One row on desktop, stacked full-width on mobile.
 */
export function CtaTrio({ align = "start", showTerms = false }: CtaTrioProps) {
  const alignRow = align === "center" ? "sm:justify-center" : "";
  const alignText = align === "center" ? "text-center" : "";
  const stripeConfigured = brand.stripePaymentLink.length > 0;

  return (
    <div>
      <div className={`flex flex-col gap-3 sm:flex-row sm:items-start ${alignRow}`}>
        {/* 1 — Buy Direct (primary) */}
        <div className="flex w-full flex-col gap-1.5 sm:w-auto">
          {stripeConfigured ? (
            <a
              href={brand.stripePaymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(37,99,235,0.7)] transition-colors hover:bg-accent-500 sm:w-auto"
            >
              <CreditCard className="h-4.5 w-4.5" aria-hidden="true" />
              Buy Direct
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-describedby="buy-direct-note"
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-accent-600/40 px-6 py-3.5 text-sm font-semibold text-slate-400 sm:w-auto"
            >
              <CreditCard className="h-4.5 w-4.5" aria-hidden="true" />
              Buy Direct
            </button>
          )}
          <p
            id="buy-direct-note"
            className={`text-xs text-slate-500 ${align === "center" ? "sm:text-center" : ""}`}
          >
            {stripeConfigured
              ? "Secure one-time purchase through Stripe"
              : "Direct checkout is being configured."}
          </p>
        </div>

        {/* 2 — View Flippa Listing (secondary) */}
        <a
          href={brand.flippaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-700 bg-panel-800 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-panel-700 sm:w-auto"
        >
          View Flippa Listing
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>

        {/* 3 — Contact for More Information (outline) */}
        <a
          href="#contact"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-700 bg-transparent px-6 py-3.5 text-sm font-semibold text-slate-300 transition-colors hover:border-accent-500/60 hover:text-white sm:w-auto"
        >
          <MessageSquare className="h-4.5 w-4.5" aria-hidden="true" />
          Contact for More Information
        </a>
      </div>

      {showTerms && (
        <p
          className={`mt-5 max-w-2xl text-xs leading-relaxed text-slate-500 ${alignText} ${align === "center" ? "mx-auto" : ""}`}
        >
          One-time purchase — the buyer receives one customised{" "}
          {brand.employeeRole} employee. No required monthly subscription is
          paid to the seller. Optional support and maintenance can be
          purchased separately. Hosting, API and other operating costs are
          paid by the buyer after handover.
        </p>
      )}
    </div>
  );
}
