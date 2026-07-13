"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowRightCircle,
  CalendarClock,
  ChevronRight,
  FileQuestion,
  Gauge,
  Link2,
  ListChecks,
  Mail,
  Search,
  X,
} from "lucide-react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { brand } from "@/config/brand";
import {
  LEAD_STATUSES,
  demoKpis,
  demoLeads,
  demoRuns,
  type DemoLead,
  type LeadStatus,
} from "@/data/demo";

type StatusFilter = LeadStatus | "All";

const statusStyles: Record<LeadStatus, string> = {
  New: "border-accent-500/40 bg-accent-500/10 text-accent-400",
  Approved: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  Rejected: "border-rose-400/40 bg-rose-400/10 text-rose-300",
  "Needs More Research": "border-amber-400/40 bg-amber-400/10 text-amber-300",
  "Contact Later": "border-slate-400/40 bg-slate-400/10 text-slate-300",
};

function StatusPill({ status }: { status: LeadStatus }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

function confidenceTone(score: number): string {
  if (score >= 75) return "text-glow-300";
  if (score >= 60) return "text-accent-400";
  return "text-slate-400";
}

function DetailBlock({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
        <Icon className="h-3.5 w-3.5" aria-hidden={true} />
        {label}
      </p>
      <div className="mt-1.5 text-sm leading-relaxed text-slate-300">
        {children}
      </div>
    </div>
  );
}

export function PreviewDashboard() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [query, setQuery] = useState("");
  const [statuses, setStatuses] = useState<Record<string, LeadStatus>>(() =>
    Object.fromEntries(demoLeads.map((lead) => [lead.id, lead.status])),
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const selectedLead: DemoLead | null =
    demoLeads.find((lead) => lead.id === selectedId) ?? null;

  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demoLeads.filter((lead) => {
      const status = statuses[lead.id];
      if (statusFilter !== "All" && status !== statusFilter) return false;
      if (!q) return true;
      return [lead.company, lead.sector, lead.location, lead.mainIssue]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, statusFilter, statuses]);

  // Drawer: close on Escape, move focus to the close button on open.
  useEffect(() => {
    if (!selectedId) return;
    closeButtonRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Dashboard header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {brand.demoEmployeeName} — {brand.employeeRole}
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-emerald-300 uppercase">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse"
                aria-hidden="true"
              />
              Active Demo
            </span>
            <DemoBadge />
          </div>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Configured for a fictional buyer: Northlight Digital, a web design
            studio targeting independent service businesses in Greater
            Manchester. All companies, metrics and links below are invented.
          </p>
        </div>
      </div>

      {/* KPI cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {demoKpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-line-800 bg-panel-900 p-4 sm:p-5"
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

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Schedule card */}
        <div className="rounded-xl border border-line-800 bg-panel-900 p-5">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4.5 w-4.5 text-accent-400" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-white">Run schedule</h2>
          </div>
          <p className="mt-3 text-lg font-semibold text-white">
            {brand.demoSchedule}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            Fictional example schedule. The buyer&apos;s real cadence is agreed
            during configuration — one schedule is included in the sale.
          </p>
          <dl className="mt-4 space-y-2 border-t border-line-800 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Next run</dt>
              <dd className="font-mono text-slate-300">Tue 08:00</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Runs completed</dt>
              <dd className="font-mono text-slate-300">12</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Approval mode</dt>
              <dd className="text-slate-300">Owner reviews all drafts</dd>
            </div>
          </dl>
        </div>

        {/* Research runs table */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-line-800 bg-panel-900 lg:col-span-2">
          <div className="flex items-center gap-2 border-b border-line-800 px-5 py-3.5">
            <Activity className="h-4.5 w-4.5 text-accent-400" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-white">
              {brand.labels.runs}
            </h2>
            <span className="ml-auto text-xs text-slate-500">
              Saved separately — never overwritten
            </span>
          </div>
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-line-800 text-[11px] tracking-wide text-slate-500 uppercase">
                  <th scope="col" className="px-5 py-2.5 font-medium">Run</th>
                  <th scope="col" className="px-4 py-2.5 font-medium">Focus</th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">
                    Scanned
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">
                    Saved
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">
                    High conf.
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-800">
                {demoRuns.map((run) => (
                  <tr key={run.id}>
                    <td className="px-5 py-3 align-top">
                      <span className="font-mono text-xs text-slate-400">
                        {run.id}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {run.date}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-top text-slate-300">
                      {run.focus}
                    </td>
                    <td className="px-4 py-3 text-right align-top font-mono text-slate-400">
                      {run.prospectsScanned}
                    </td>
                    <td className="px-4 py-3 text-right align-top font-mono text-white">
                      {run.leadsSaved}
                    </td>
                    <td className="px-4 py-3 text-right align-top font-mono text-glow-300">
                      {run.highConfidence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Leads table with filters */}
      <div className="mt-5 overflow-hidden rounded-xl border border-line-800 bg-panel-900">
        <div className="flex flex-col gap-3 border-b border-line-800 px-5 py-4 sm:flex-row sm:items-center">
          <h2 className="text-sm font-semibold text-white">
            {brand.labels.leads}{" "}
            <span className="font-normal text-slate-500">
              ({filteredLeads.length} shown)
            </span>
          </h2>
          <div className="relative sm:ml-auto sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search company, sector, issue…"
              aria-label="Search leads"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full rounded-lg border border-line-800 bg-ink-900 py-2 pr-3 pl-9 text-sm text-white placeholder:text-slate-600"
            />
          </div>
        </div>

        <div
          className="flex flex-wrap gap-2 border-b border-line-800 px-5 py-3"
          role="group"
          aria-label="Filter leads by status"
        >
          {(["All", ...LEAD_STATUSES] as StatusFilter[]).map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(status)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-accent-500 bg-accent-600/20 text-white"
                    : "border-line-800 bg-panel-800 text-slate-400 hover:border-line-700 hover:text-slate-200"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line-800 text-[11px] tracking-wide text-slate-500 uppercase">
                <th scope="col" className="px-5 py-2.5 font-medium">Company</th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Sector · Location
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  {brand.labels.confidence}
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">Status</th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  <span className="sr-only">Open lead</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-800">
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="cursor-pointer transition-colors hover:bg-panel-800"
                  onClick={() => setSelectedId(lead.id)}
                >
                  <td className="px-5 py-3.5">
                    <span className="font-medium text-white">{lead.company}</span>
                    <span className="mt-0.5 block max-w-xs truncate text-xs text-slate-500">
                      {lead.mainIssue}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-400">
                    {lead.sector} · {lead.location}
                  </td>
                  <td
                    className={`px-4 py-3.5 font-mono font-semibold ${confidenceTone(lead.confidence)}`}
                  >
                    {lead.confidence}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusPill status={statuses[lead.id]} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent-400 hover:text-accent-500"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedId(lead.id);
                      }}
                    >
                      Open
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-500">
                    No leads match the current filters. Clear the search or
                    choose a different status.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead detail drawer */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Lead detail: ${selectedLead.company}`}
        >
          <button
            type="button"
            aria-label="Close lead detail"
            className="absolute inset-0 cursor-default bg-ink-950/70 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
          />
          <div className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-line-800 bg-panel-900 shadow-2xl">
            <div className="sticky top-0 z-10 border-b border-line-800 bg-panel-900/95 px-5 py-4 backdrop-blur sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-white">
                      {selectedLead.company}
                    </h2>
                    <DemoBadge />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedLead.sector} · {selectedLead.location} · Found in{" "}
                    <span className="font-mono">{selectedLead.foundInRun}</span>
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-800 text-slate-400 hover:text-white"
                >
                  <span className="sr-only">Close</span>
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-sm font-semibold ${confidenceTone(selectedLead.confidence)}`}
                >
                  <Gauge className="h-4 w-4" aria-hidden="true" />
                  {brand.labels.confidence} {selectedLead.confidence}/100
                </span>
                <label className="ml-auto flex items-center gap-2 text-xs text-slate-500">
                  Status
                  <select
                    value={statuses[selectedLead.id]}
                    onChange={(event) =>
                      setStatuses((prev) => ({
                        ...prev,
                        [selectedLead.id]: event.target.value as LeadStatus,
                      }))
                    }
                    className="rounded-lg border border-line-800 bg-ink-900 px-2.5 py-1.5 text-xs font-medium text-white"
                  >
                    {LEAD_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="space-y-6 px-5 py-6 sm:px-6">
              <DetailBlock icon={Gauge} label="Main business issue">
                {selectedLead.mainIssue}
              </DetailBlock>

              <DetailBlock icon={ListChecks} label={brand.labels.evidence}>
                <ul className="space-y-3">
                  {selectedLead.evidence.map((item) => (
                    <li
                      key={item.observation}
                      className="rounded-lg border border-line-800 bg-ink-900 p-3"
                    >
                      <p className="text-sm text-slate-300">{item.observation}</p>
                      <p className="mt-1.5 font-mono text-xs text-slate-500">
                        Source: {item.source}
                      </p>
                    </li>
                  ))}
                </ul>
              </DetailBlock>

              <DetailBlock icon={ArrowRightCircle} label="Relevant opportunity">
                {selectedLead.opportunity}
              </DetailBlock>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-amber-400/25 bg-amber-400/5 p-4">
                  <p className="text-[11px] font-semibold tracking-wide text-amber-300 uppercase">
                    Why not higher?
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedLead.whyNotHigher}
                  </p>
                </div>
                <div className="rounded-lg border border-line-800 bg-ink-900 p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    <FileQuestion className="h-3.5 w-3.5" aria-hidden="true" />
                    Missing information
                  </p>
                  <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm text-slate-400">
                    {selectedLead.missingInfo.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <DetailBlock icon={Link2} label="Sources">
                <ul className="space-y-1.5">
                  {selectedLead.sources.map((source) => (
                    <li key={source} className="font-mono text-xs text-slate-500">
                      {source}
                    </li>
                  ))}
                </ul>
              </DetailBlock>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-line-800 bg-ink-900 p-4">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    Suggested service
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">
                    {selectedLead.suggestedService}
                  </p>
                </div>
                <div className="rounded-lg border border-line-800 bg-ink-900 p-4">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    Recommended next action
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">
                    {selectedLead.nextAction}
                  </p>
                </div>
              </div>

              {/* Outreach draft panel */}
              <div className="rounded-xl border border-line-800 bg-ink-900">
                <div className="flex flex-wrap items-center gap-2 border-b border-line-800 px-4 py-3">
                  <Mail className="h-4 w-4 text-accent-400" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-white">
                    Outreach draft
                  </h3>
                  <span
                    className={`ml-auto inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      selectedLead.outreach.approvalState === "Approved by owner"
                        ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                        : selectedLead.outreach.approvalState === "Rejected by owner"
                          ? "border-rose-400/40 bg-rose-400/10 text-rose-300"
                          : "border-amber-400/40 bg-amber-400/10 text-amber-300"
                    }`}
                  >
                    {selectedLead.outreach.approvalState}
                  </span>
                </div>
                <div className="px-4 py-4">
                  <p className="text-xs font-medium text-slate-500">Subject</p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {selectedLead.outreach.subject}
                  </p>
                  <p className="mt-4 text-xs font-medium text-slate-500">Body</p>
                  <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-slate-400">
                    {selectedLead.outreach.body}
                  </p>
                </div>
                <p className="border-t border-line-800 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
                  Drafts are never sent automatically. In the real system,
                  approving a draft releases it to the owner to send from their
                  own channels.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
