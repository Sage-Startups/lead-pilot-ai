import {
  CopyX,
  FileCheck2,
  HardDriveDownload,
  ScanSearch,
  ServerCog,
  UserCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";

interface Card {
  icon: LucideIcon;
  title: string;
  body: string;
}

const cards: Card[] = [
  {
    icon: FileCheck2,
    title: "Evidence required",
    body: "A lead without supporting observations and sources doesn't make it into your dashboard. The bar is set in your configuration.",
  },
  {
    icon: CopyX,
    title: "Duplicate protection",
    body: "Previously researched, rejected and excluded businesses are remembered across runs, so the same prospect never wastes your time twice.",
  },
  {
    icon: ScanSearch,
    title: "Explainable scoring",
    body: "Every confidence score comes with the reasoning behind it — including what would have made it higher. No black-box rankings.",
  },
  {
    icon: UserCheck,
    title: "Human approval",
    body: "The included version drafts outreach but never sends it. Every message requires your explicit approval before any prospect is contacted.",
  },
  {
    icon: ServerCog,
    title: "Separate deployment",
    body: "Your employee runs in your own accounts and infrastructure — independent of the seller and of any other business.",
  },
  {
    icon: HardDriveDownload,
    title: "Local backups, optional",
    body: "Leads, run reports and outreach drafts can be exported to CSV and document formats you keep locally — your records, on your terms.",
  },
];

export function QualityControl() {
  return (
    <Section
      id="quality"
      eyebrow="Quality & Control"
      title="Built to be trusted with your pipeline."
      intro="Controls are designed in, not bolted on. You stay the decision-maker at every point where it matters."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-line-800 bg-panel-900 p-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-glow-400/25 bg-glow-400/10">
              <card.icon className="h-5 w-5 text-glow-400" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-white">
              {card.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {card.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
