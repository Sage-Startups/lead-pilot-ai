import {
  AlertTriangle,
  ArrowRightCircle,
  BadgeCheck,
  FileQuestion,
  Gauge,
  Lightbulb,
  Link2,
  ListChecks,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";

interface Field {
  icon: LucideIcon;
  title: string;
  body: string;
}

const fields: Field[] = [
  {
    icon: AlertTriangle,
    title: "Main business issue",
    body: "The single most important problem observed at the prospect — the reason they might need you at all.",
  },
  {
    icon: ListChecks,
    title: "Supporting evidence",
    body: "The specific observations behind the issue, each tied to where it was seen. No evidence, no lead.",
  },
  {
    icon: Lightbulb,
    title: "Relevant opportunity",
    body: "How your services map onto the issue — framed around the prospect's situation, not your brochure.",
  },
  {
    icon: Gauge,
    title: "Confidence score",
    body: "An explainable 0–100 score derived from your qualification rules, so you can rank a full run at a glance.",
  },
  {
    icon: BadgeCheck,
    title: "“Why not higher”",
    body: "An honest note on what holds the score back — ambiguity, missing decision-maker, possible existing supplier.",
  },
  {
    icon: FileQuestion,
    title: "Missing information",
    body: "What the employee couldn't establish and would want to confirm before outreach goes out.",
  },
  {
    icon: Link2,
    title: "Source links",
    body: "References to where each observation came from, so every claim in the record can be checked by a human.",
  },
  {
    icon: ArrowRightCircle,
    title: "Recommended next action",
    body: "A concrete suggestion: draft outreach, research further, park for later or exclude — always yours to accept or override.",
  },
];

export function Evidence() {
  return (
    <Section
      id="evidence"
      eyebrow="Evidence Over Empty Lists"
      title="Every lead arrives ready to be judged."
      intro="Scraped name-and-email lists make you do the real work. This employee's output is different: each lead is a small, structured research file you can evaluate in under a minute."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((field) => (
          <div
            key={field.title}
            className="rounded-xl border border-line-800 bg-panel-900 p-5"
          >
            <field.icon className="h-5 w-5 text-glow-400" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-semibold text-white">
              {field.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {field.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
