import { Building2, KeyRound } from "lucide-react";
import { Section } from "@/components/ui/section";
import { brand } from "@/config/brand";

const configItems = [
  {
    label: "Your branding",
    detail: "Dashboard name, employee name and report headers carry your identity.",
  },
  {
    label: "Your services",
    detail: "The employee understands what you sell and maps issues to your offerings.",
  },
  {
    label: "Your market & locations",
    detail: "Target sectors and geographies are set to where you actually win work.",
  },
  {
    label: "Your exclusions",
    detail: "Competitors, existing clients, franchises, sectors you avoid — permanently skipped.",
  },
  {
    label: "Your scoring rules",
    detail: "What counts as high-confidence is defined by your qualification criteria.",
  },
  {
    label: "Your schedule",
    detail: "One agreed run cadence — for example, weekday mornings before you start.",
  },
  {
    label: "Your report structure",
    detail: "Run summaries and lead files organised the way you want to read them.",
  },
  {
    label: "Your outreach tone",
    detail: "Drafts written in your voice — formal, warm, direct — from real examples you approve.",
  },
  {
    label: "Your approval policy",
    detail: "Who reviews drafts and what happens to rejected leads is decided by you.",
  },
];

export function OneBuyer() {
  return (
    <Section
      id="configured"
      eyebrow="One Employee, One Buyer"
      title="Configured for your business — then handed over, keys included."
      intro="This is not a shared platform seat. After purchase, the employee is set up around one business: yours. “Trained” here means exactly what it says on the record — your instructions, examples, scoring rules, knowledge, exclusions and workflows — not a proprietary foundation model or model fine-tuning."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
          {configItems.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-line-800 bg-panel-900 p-4"
            >
              <h3 className="text-sm font-semibold text-white">{item.label}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-accent-500/30 bg-gradient-to-b from-accent-600/10 to-panel-900 p-6">
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-500/40 bg-accent-500/15">
              <KeyRound className="h-5 w-5 text-accent-400" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-white">
              You own the deployment.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              The buyer receives an independent repository, database and
              deployment set up under their own accounts — separate from the
              seller&apos;s environment. Documentation and a recorded
              walkthrough are included, plus {brand.supportPeriod} of defined
              post-sale support.
            </p>
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-500">
            <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            One buyer. One configuration. One private deployment.
          </p>
        </div>
      </div>
    </Section>
  );
}
