import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/section";
import { brand } from "@/config/brand";

interface FaqItem {
  question: string;
  answer: string;
}

const items: FaqItem[] = [
  {
    question: "Is this a SaaS subscription?",
    answer:
      "No. This is a one-off sale of a digital asset. You buy the employee once, it is configured for your business, and the source code and deployment are transferred to you. There is no forced monthly subscription and no platform the seller can switch off.",
  },
  {
    question: "Is it already configured when I buy it?",
    answer:
      "The system is built and working — the dashboard preview shows the real interface with fictional data. Your specific configuration (sectors, locations, services, exclusions, scoring rules, schedule, outreach tone and approval policy) is completed with you after purchase, as part of the handover.",
  },
  {
    question: "Does it send emails to prospects?",
    answer:
      "No. The included version drafts outreach messages but never sends anything automatically. Every draft waits in an approval queue until a human reviews and approves it — and sending itself happens from your own channels, under your control.",
  },
  {
    question: "Do I own the source code?",
    answer:
      "Yes. The sale includes a clean, documented source code repository transferred to your ownership, along with an independent deployment set up under your own accounts, an environment and security guide, and a recorded walkthrough.",
  },
  {
    question: "What costs remain after purchase?",
    answer:
      "You pay your own running costs: hosting and AI API usage under your own accounts. These vary with how often the employee runs, how much it researches, and your providers' pricing — the economics calculator on this page lets you model your own estimate. There are no fees owed to the seller unless you separately agree optional support.",
  },
  {
    question: "Is revenue guaranteed?",
    answer:
      "No. This is a pre-revenue software asset. It organises research and drafts outreach; winning clients depends on your market, your offer and your follow-up. Nothing on this site is a forecast or guarantee of leads, sales, savings or ROI.",
  },
  {
    question: "Can I self-manage it after handover?",
    answer:
      `Yes — that's the point of the operating documents, the environment guide and the recorded walkthrough. The included ${brand.supportPeriod} support period covers handover questions. Beyond that, ongoing help is optional and agreed separately; declining it doesn't affect what you own.`,
  },
  {
    question: "Is this GrowthAgent OS?",
    answer:
      "No. This sale does not include access to any private GrowthAgent environment, data, prompts or credentials. What you buy is an independent, self-contained AI Lead Finder employee with its own repository and deployment, owned entirely by you.",
  },
];

export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="Questions Buyers Ask"
      title="Straight answers before you commit."
    >
      <div className="mx-auto max-w-3xl divide-y divide-line-800 rounded-xl border border-line-800 bg-panel-900">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-slate-100 select-none sm:px-6 sm:py-5 sm:text-base">
              {item.question}
              <ChevronDown
                className="h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:px-6">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
