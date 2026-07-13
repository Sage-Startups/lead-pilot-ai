import Link from "next/link";
import { ArrowUpRight, CalendarClock, CheckCircle2, FileSearch } from "lucide-react";
import { Section } from "@/components/ui/section";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { brand } from "@/config/brand";
import { demoKpis, demoLeads, demoRuns } from "@/data/demo";

const featuredLead = demoLeads[0];

function confidenceTone(score: number): string {
  if (score >= 75) return "text-glow-300";
  if (score >= 60) return "text-accent-400";
  return "text-slate-400";
}

/** Static landing-page showcase of the operations dashboard. All data fictional. */
export function DashboardShowcase() {
  return (
    <Section
      id="showcase"
      eyebrow="The Operations Dashboard"
      title="A management view of everything your employee finds."
      intro="Leads, research runs, evidence and approvals in one private dashboard. Everything below is fictional demonstration data — explore the full interactive preview to see how it works."
    >
      <BrowserFrame address={`app.${brand.name.toLowerCase()}.example/dashboard`}>
        <div className="space-y-5 bg-ink-900 p-4 sm:p-6">
          {/* KPI cards */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {demoKpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-lg border border-line-800 bg-panel-900 p-4"
              >
                <p className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                  {kpi.label}
                </p>
                <p className="mt-1.5 text-xl font-semibold text-white sm:text-2xl">
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{kpi.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-5">
            {/* Recent runs + lead table */}
            <div className="min-w-0 space-y-5 lg:col-span-3">
              <div className="rounded-lg border border-line-800 bg-panel-900">
                <div className="flex items-center gap-2 border-b border-line-800 px-4 py-3">
                  <CalendarClock className="h-4 w-4 text-accent-400" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-white">
                    Recent {brand.labels.runs}
                  </h3>
                </div>
                <ul className="divide-y divide-line-800">
                  {demoRuns.slice(0, 3).map((run) => (
                    <li
                      key={run.id}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm text-slate-200">
                          {run.focus}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {run.date} · {run.duration}
                        </p>
                      </div>
                      <p className="shrink-0 text-xs text-slate-400">
                        <span className="font-semibold text-white">
                          {run.leadsSaved}
                        </span>{" "}
                        leads saved
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-lg border border-line-800 bg-panel-900">
                <div className="flex items-center gap-2 border-b border-line-800 px-4 py-3">
                  <FileSearch className="h-4 w-4 text-accent-400" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-white">
                    Latest {brand.labels.leads}
                  </h3>
                </div>
                <div className="relative overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-line-800 text-[11px] tracking-wide text-slate-500 uppercase">
                        <th scope="col" className="px-4 py-2.5 font-medium">
                          Company
                        </th>
                        <th scope="col" className="px-4 py-2.5 font-medium">
                          Sector
                        </th>
                        <th scope="col" className="px-4 py-2.5 font-medium">
                          {brand.labels.confidence}
                        </th>
                        <th scope="col" className="px-4 py-2.5 font-medium">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line-800">
                      {demoLeads.slice(0, 4).map((lead) => (
                        <tr key={lead.id}>
                          <td className="px-4 py-3 text-slate-200">
                            {lead.company}
                          </td>
                          <td className="px-4 py-3 text-slate-400">
                            {lead.sector}
                          </td>
                          <td
                            className={`px-4 py-3 font-mono font-semibold ${confidenceTone(lead.confidence)}`}
                          >
                            {lead.confidence}
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-full border border-line-700 bg-panel-800 px-2 py-0.5 text-xs text-slate-300">
                              {lead.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Lead detail */}
            <div className="rounded-lg border border-line-800 bg-panel-900 lg:col-span-2">
              <div className="border-b border-line-800 px-4 py-3">
                <h3 className="text-sm font-semibold text-white">
                  Lead detail — {featuredLead.company}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {featuredLead.sector} · {featuredLead.location} ·{" "}
                  {brand.labels.confidence}{" "}
                  <span className="font-mono font-semibold text-glow-300">
                    {featuredLead.confidence}
                  </span>
                </p>
              </div>
              <div className="space-y-4 px-4 py-4 text-sm">
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                    Main business issue
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-300">
                    {featuredLead.mainIssue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                    {brand.labels.evidence}
                  </p>
                  <ul className="mt-1.5 space-y-2">
                    {featuredLead.evidence.slice(0, 2).map((item) => (
                      <li key={item.observation} className="flex gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-400"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-slate-400">
                          {item.observation}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                    Recommended next action
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-300">
                    {featuredLead.nextAction}
                  </p>
                </div>
                <div className="rounded-md border border-amber-400/30 bg-amber-400/5 px-3 py-2 text-xs leading-relaxed text-amber-200/90">
                  Outreach drafts wait in the approval queue. Nothing is sent
                  without the owner&apos;s explicit approval.
                </div>
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>

      <div className="mt-6 flex justify-center">
        <Link
          href="/preview"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 hover:text-accent-500"
        >
          Open the full interactive preview
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
