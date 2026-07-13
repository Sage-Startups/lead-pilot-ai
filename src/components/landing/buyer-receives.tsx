import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Section } from "@/components/ui/section";
import { brand } from "@/config/brand";

const included = [
  "One configured AI Lead Finder employee, set up for your business",
  "Private operations dashboard for leads, runs, outreach and approvals",
  "Buyer-specific branding, services, market, locations and exclusions",
  "One agreed research schedule (e.g. weekday mornings)",
  "Lead, run, outreach-draft and approval workflows",
  "Clean, documented source code repository transferred to you",
  "Independent deployment under your own accounts",
  "Environment and security setup guide",
  "Operating documents: how to run, review and adjust the employee",
  "Recorded walkthrough of the whole system",
  `Defined post-sale support period (${brand.supportPeriod})`,
];

const excluded = [
  "Automatic sending of outreach — every message requires human approval",
  "Unlimited custom integrations — additional integrations are quoted separately",
  "Guaranteed lead quantities, sales or revenue — results depend on your market and follow-up",
  "Access to the seller's private GrowthAgent environment, data or credentials",
  "Indefinite management by the seller — ongoing support is optional and agreed separately",
];

export function BuyerReceives() {
  return (
    <Section
      id="included"
      eyebrow="The Asset"
      title="What the buyer receives — and what's deliberately excluded."
      intro="A clean transfer, documented end to end. The full due-diligence asset list breaks this down item by item."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-line-800 bg-panel-900 p-6 sm:p-7">
          <h3 className="text-base font-semibold text-white">Included in the sale</h3>
          <ul className="mt-5 space-y-3">
            {included.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-glow-400"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col rounded-xl border border-line-800 bg-panel-900 p-6 sm:p-7">
          <h3 className="text-base font-semibold text-white">
            Not included by default
          </h3>
          <ul className="mt-5 space-y-3">
            {excluded.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                <X
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <Link
              href="/assets"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 hover:text-accent-500"
            >
              Review the full due-diligence asset list
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
