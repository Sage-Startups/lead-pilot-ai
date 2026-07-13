import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Check,
  Database,
  ExternalLink,
  FileCode2,
  LayoutDashboard,
  LifeBuoy,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Section } from "@/components/ui/section";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Buyer Asset List & Due Diligence",
  description: `Everything included in the ${brand.productName} sale — source code, deployment, documentation, configuration and support — plus what is deliberately excluded.`,
};

interface AssetGroup {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
}

const assetGroups: AssetGroup[] = [
  {
    icon: FileCode2,
    title: "Source code repository",
    description:
      "A clean, documented codebase transferred to the buyer's own account.",
    items: [
      "Full application source for the AI Lead Finder employee and its dashboard",
      "Typed configuration files for targeting, exclusions, scoring and schedule",
      "Prompt and workflow instruction files, written in plain language and editable by the buyer",
      "Repository history cleaned of any seller-specific credentials or data",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Private operations dashboard",
    description: "The management interface shown in the preview, deployed for one buyer.",
    items: [
      "Lead records with evidence, scoring, sources and next actions",
      "Research run history — each run stored separately, never overwritten",
      "Outreach draft queue with approval workflow (no automatic sending)",
      "Status workflow: New, Approved, Rejected, Needs More Research, Contact Later",
    ],
  },
  {
    icon: Database,
    title: "Independent deployment",
    description: "Set up under the buyer's own accounts during handover.",
    items: [
      "Database and application deployment configured in the buyer's own hosting accounts",
      "Scheduled runs configured to the agreed cadence",
      "AI API access configured against the buyer's own provider account and keys",
      "No dependency on the seller's infrastructure after handover",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Environment & security guide",
    description: "So the buyer can operate safely from day one.",
    items: [
      "Environment variable reference and secrets-handling guidance",
      "Access control recommendations for the dashboard",
      "Backup and export guidance (optional local CSV / report / outreach backups)",
      "Key rotation and provider-billing monitoring notes",
    ],
  },
  {
    icon: BookOpen,
    title: "Operating documents",
    description: "Practical manuals, not marketing.",
    items: [
      "How to review a research run and judge lead quality",
      "How to adjust targeting, exclusions and scoring rules",
      "How to manage the approval queue and record outcomes",
      "Troubleshooting guide for common operational issues",
    ],
  },
  {
    icon: Video,
    title: "Recorded walkthrough & support",
    description: "Handover you can rewatch, plus a defined support window.",
    items: [
      "Recorded video walkthrough of the full system, kept by the buyer",
      `${brand.supportPeriod} of defined post-sale support for handover and setup questions`,
      "Configuration session to set up the buyer's targeting, tone and approval policy",
      "Optional ongoing support available under a separate agreement — never required",
    ],
  },
];

const exclusions = [
  {
    item: "Automatic outreach sending",
    reason:
      "By design. The included version drafts messages only; a human must approve before any contact, and sending happens from the buyer's own channels.",
  },
  {
    item: "Unlimited custom integrations",
    reason:
      "The sale includes the workflows listed above. Additional integrations (CRMs, other data sources) can be scoped and quoted separately.",
  },
  {
    item: "Guaranteed lead quantities, sales or revenue",
    reason:
      "The asset is pre-revenue. Output depends on the buyer's market, configuration and follow-up. No performance guarantees are made or implied.",
  },
  {
    item: "Access to the seller's private GrowthAgent environment",
    reason:
      "The buyer's deployment is fully independent. No seller credentials, data, prompts or infrastructure are shared or transferred.",
  },
  {
    item: "Indefinite management by the seller",
    reason:
      `Included support is limited to the defined ${brand.supportPeriod} period. Beyond that, the buyer self-manages or agrees optional support separately.`,
  },
];

export default function AssetsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Section
          eyebrow="Due Diligence"
          title="The complete buyer asset list."
          intro="Everything transferred in the sale, grouped the way a buyer's technical reviewer would want to see it. If an item isn't listed here, assume it isn't included and ask before bidding."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {assetGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-line-800 bg-panel-900 p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-500/30 bg-accent-500/10">
                    <group.icon className="h-5 w-5 text-accent-400" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-white">
                      {group.title}
                    </h2>
                    <p className="text-xs text-slate-500">{group.description}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-glow-400"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Read Before Bidding"
          title="Deliberately excluded from the default sale."
          intro="Clear boundaries protect both sides. Each exclusion below is intentional, and most can be discussed as separately scoped work if you need it."
          className="pt-0"
        >
          <div className="overflow-hidden rounded-xl border border-line-800 bg-panel-900">
            <ul className="divide-y divide-line-800">
              {exclusions.map((exclusion) => (
                <li key={exclusion.item} className="flex gap-4 px-5 py-4 sm:px-6">
                  <X
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400/80"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {exclusion.item}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {exclusion.reason}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-accent-500/30 bg-accent-600/10 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-white">
                <LifeBuoy className="h-5 w-5 text-accent-400" aria-hidden="true" />
                Questions during due diligence?
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-400">
                Ask through the listing before you bid. Serious buyers can
                request the documentation index and a live walkthrough of the
                system running on demonstration data.
              </p>
            </div>
            <a
              href={brand.flippaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-500"
            >
              View the Flippa Listing
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Want to see the product first?{" "}
            <Link href="/preview" className="font-medium text-accent-400 hover:text-accent-500">
              Open the interactive dashboard preview
            </Link>
            .
          </p>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
