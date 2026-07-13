import {
  Archive,
  ClipboardCheck,
  PenLine,
  Scale,
  Search,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";

interface Step {
  icon: LucideIcon;
  title: string;
  body: string;
}

const steps: Step[] = [
  {
    icon: Target,
    title: "Understand the target",
    body: "Each run starts from your configuration: sectors, locations, services, exclusions and qualification rules. The employee never guesses what a good prospect looks like — you define it once, in plain language.",
  },
  {
    icon: Search,
    title: "Research prospects",
    body: "The employee works through public information about candidate businesses in your market, gathering what can actually be observed — websites, listings, reviews, published announcements.",
  },
  {
    icon: Scale,
    title: "Qualify the opportunity",
    body: "Every candidate is scored against your rules. Businesses that match your exclusions are set aside and recorded, so future runs don't waste time re-reviewing them.",
  },
  {
    icon: PenLine,
    title: "Prepare the approach",
    body: "For qualified leads, the employee drafts a specific, evidence-based outreach message in your configured tone — referencing what was actually found, not generic filler.",
  },
  {
    icon: ClipboardCheck,
    title: "Request approval",
    body: "Drafts go into your approval queue. Nothing is ever sent automatically — you review, edit, approve or reject each message before any contact happens.",
  },
  {
    icon: Archive,
    title: "Preserve the record",
    body: "Every run is saved separately with its own leads, evidence and decisions. Old work is never overwritten, so you keep a full history of what was researched, when and why.",
  },
];

export function WorkingDay() {
  return (
    <Section
      id="process"
      eyebrow="A Working Day"
      title="Six steps, every scheduled run."
      intro="The employee follows the same disciplined process on every run — and because runs are stored separately, its work builds into a permanent, reviewable record rather than a list that gets replaced."
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-xl border border-line-800 bg-panel-900 p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-500/30 bg-accent-500/10">
                <step.icon className="h-5 w-5 text-accent-400" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-slate-500">
                Step {index + 1}
              </span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
