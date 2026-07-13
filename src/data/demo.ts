/**
 * Fictional demonstration data for the dashboard preview.
 *
 * Every company, person, metric, URL and quote in this file is invented for
 * demonstration purposes only. Nothing here describes a real prospect, a real
 * customer or real performance. The UI labels all of it "Demonstration Data".
 *
 * The demo scenario: the employee has been configured for a fictional buyer —
 * "Northlight Digital", an invented web design and marketing studio targeting
 * independent service businesses in Greater Manchester.
 */

export type LeadStatus =
  | "New"
  | "Approved"
  | "Rejected"
  | "Needs More Research"
  | "Contact Later";

export const LEAD_STATUSES: readonly LeadStatus[] = [
  "New",
  "Approved",
  "Rejected",
  "Needs More Research",
  "Contact Later",
] as const;

export interface EvidenceItem {
  /** What was observed. */
  observation: string;
  /** Where it was observed (placeholder source, never a real business). */
  source: string;
}

export interface OutreachDraft {
  subject: string;
  body: string;
  /** Drafts are never sent automatically; they wait in the approval queue. */
  approvalState: "Awaiting approval" | "Approved by owner" | "Rejected by owner";
}

export interface DemoLead {
  id: string;
  company: string;
  sector: string;
  location: string;
  status: LeadStatus;
  /** 0–100 explainable score. */
  confidence: number;
  mainIssue: string;
  evidence: EvidenceItem[];
  opportunity: string;
  whyNotHigher: string;
  missingInfo: string[];
  sources: string[];
  suggestedService: string;
  nextAction: string;
  foundInRun: string;
  outreach: OutreachDraft;
}

export interface DemoRun {
  id: string;
  date: string;
  focus: string;
  prospectsScanned: number;
  leadsSaved: number;
  highConfidence: number;
  duration: string;
  status: "Completed" | "Completed with notes";
}

export interface DemoKpi {
  label: string;
  value: string;
  detail: string;
}

/** Headline KPI cards. All figures are fictional. */
export const demoKpis: DemoKpi[] = [
  {
    label: "Total leads on file",
    value: "84",
    detail: "Across 12 saved research runs",
  },
  {
    label: "High-confidence leads",
    value: "23",
    detail: "Scored 75+ with evidence attached",
  },
  {
    label: "Awaiting approval",
    value: "6",
    detail: "Outreach drafts queued for owner review",
  },
  {
    label: "Latest research run",
    value: "Today 08:00",
    detail: "14 prospects scanned, 7 leads saved",
  },
];

/** Recent research runs. Each run is stored separately and never overwritten. */
export const demoRuns: DemoRun[] = [
  {
    id: "RUN-0112",
    date: "Mon 13 Jul, 08:00",
    focus: "Independent dental practices — Stockport & Cheadle",
    prospectsScanned: 14,
    leadsSaved: 7,
    highConfidence: 3,
    duration: "22 min",
    status: "Completed",
  },
  {
    id: "RUN-0111",
    date: "Fri 10 Jul, 08:00",
    focus: "Family law firms — Manchester city centre",
    prospectsScanned: 11,
    leadsSaved: 5,
    highConfidence: 2,
    duration: "19 min",
    status: "Completed",
  },
  {
    id: "RUN-0110",
    date: "Thu 9 Jul, 08:00",
    focus: "Heating & plumbing contractors — Trafford",
    prospectsScanned: 16,
    leadsSaved: 6,
    highConfidence: 2,
    duration: "24 min",
    status: "Completed with notes",
  },
  {
    id: "RUN-0109",
    date: "Wed 8 Jul, 08:00",
    focus: "Independent opticians — Salford & Eccles",
    prospectsScanned: 9,
    leadsSaved: 4,
    highConfidence: 1,
    duration: "17 min",
    status: "Completed",
  },
  {
    id: "RUN-0108",
    date: "Tue 7 Jul, 08:00",
    focus: "Boutique accountancy firms — Didsbury",
    prospectsScanned: 12,
    leadsSaved: 5,
    highConfidence: 2,
    duration: "20 min",
    status: "Completed",
  },
];

/**
 * Fictional leads. Company names are invented; source links are placeholders
 * that point at example.com and do not resolve to real businesses.
 */
export const demoLeads: DemoLead[] = [
  {
    id: "LD-2041",
    company: "Harborview Dental Studio",
    sector: "Dental practice",
    location: "Stockport",
    status: "New",
    confidence: 86,
    mainIssue:
      "The practice website is not mobile-friendly and the online booking link returns an error, so evening and weekend enquiries have no clear route in.",
    evidence: [
      {
        observation:
          "Homepage fails basic mobile rendering checks; navigation is unusable below tablet width.",
        source: "example.com/harborview-dental (placeholder)",
      },
      {
        observation:
          "The “Book an appointment” button links to a page that returns a 404 error.",
        source: "example.com/harborview-dental/book (placeholder)",
      },
      {
        observation:
          "Recent public reviews mention difficulty getting through by phone during lunchtime hours.",
        source: "Review platform listing (placeholder)",
      },
    ],
    opportunity:
      "Rebuild the site mobile-first with a working booking journey, so out-of-hours enquiries convert instead of bouncing.",
    whyNotHigher:
      "No decision-maker identified yet, and the practice may already be in discussion with another agency — a recent job listing mentions a “website refresh project”.",
    missingInfo: [
      "Name and role of the practice manager or owner",
      "Whether the booking system is contracted to a third party",
      "Approximate monthly enquiry volume",
    ],
    sources: [
      "example.com/harborview-dental (placeholder)",
      "Company registry listing (placeholder)",
      "Review platform listing (placeholder)",
    ],
    suggestedService: "Mobile-first website rebuild with booking integration",
    nextAction:
      "Identify the practice manager, then submit the outreach draft for owner approval.",
    foundInRun: "RUN-0112",
    outreach: {
      subject: "Broken booking link on the Harborview Dental site",
      body: "Hi [Name],\n\nWhile researching dental practices in Stockport I noticed the “Book an appointment” button on your website currently leads to an error page, and the site is hard to use on a phone — which is how most patients will find you.\n\nWe rebuild sites like yours mobile-first with a working booking journey. If it would help, I can send over a short note showing exactly what we found and how we'd fix it.\n\nBest regards,\n[Owner name]\nNorthlight Digital (fictional demo sender)",
      approvalState: "Awaiting approval",
    },
  },
  {
    id: "LD-2040",
    company: "Bramley & Finch Accountants",
    sector: "Accountancy",
    location: "Didsbury",
    status: "Approved",
    confidence: 81,
    mainIssue:
      "Strong local reputation but almost no search visibility — the firm ranks below newer competitors for its own core services.",
    evidence: [
      {
        observation:
          "Site has no service pages; all offerings are described on a single page with thin content.",
        source: "example.com/bramley-finch (placeholder)",
      },
      {
        observation:
          "Firm does not appear in the local map results for “accountant Didsbury” style searches.",
        source: "Search results snapshot (placeholder)",
      },
    ],
    opportunity:
      "Build out dedicated service pages and a local search profile so the firm's reputation is matched by its visibility.",
    whyNotHigher:
      "Partner-led firms can be slow to commit to marketing spend, and there is no evidence yet of an active budget for this.",
    missingInfo: [
      "Which partner owns marketing decisions",
      "Whether the firm has tried SEO before",
    ],
    sources: [
      "example.com/bramley-finch (placeholder)",
      "Local directory listing (placeholder)",
    ],
    suggestedService: "Local SEO and service-page build-out",
    nextAction: "Outreach draft approved — owner to send from their own inbox.",
    foundInRun: "RUN-0108",
    outreach: {
      subject: "Bramley & Finch's visibility gap in local search",
      body: "Hi [Name],\n\nYour firm has one of the strongest reputations in Didsbury, but it doesn't show up where new clients are actually looking — the local search results for your core services.\n\nWe help established firms close exactly this gap with dedicated service pages and a properly built local profile. Happy to share the two or three specific things we noticed, with no obligation.\n\nBest regards,\n[Owner name]\nNorthlight Digital (fictional demo sender)",
      approvalState: "Approved by owner",
    },
  },
  {
    id: "LD-2039",
    company: "Kestrel Heating Services",
    sector: "Heating & plumbing",
    location: "Trafford",
    status: "Needs More Research",
    confidence: 62,
    mainIssue:
      "Growing installer with no website of its own — relies entirely on a single directory listing and word of mouth.",
    evidence: [
      {
        observation:
          "No standalone website found; the only web presence is a directory profile last updated over a year ago.",
        source: "Trade directory listing (placeholder)",
      },
      {
        observation:
          "Van livery photographed in local community posts shows a phone number but no web address.",
        source: "Community group post (placeholder)",
      },
    ],
    opportunity:
      "A simple, fast site with clear service areas and a quote form would give the business its first owned channel.",
    whyNotHigher:
      "Unclear whether the owner wants to grow beyond current capacity — some sole traders deliberately stay referral-only.",
    missingInfo: [
      "Owner's growth intentions",
      "Team size and coverage area",
      "Whether they subcontract for larger firms",
    ],
    sources: [
      "Trade directory listing (placeholder)",
      "Community group post (placeholder)",
    ],
    suggestedService: "Starter website with quote-request form",
    nextAction:
      "Queued for a follow-up research pass to confirm team size and growth intent before drafting outreach.",
    foundInRun: "RUN-0110",
    outreach: {
      subject: "A first website for Kestrel Heating",
      body: "Hi [Name],\n\nI came across Kestrel Heating while researching well-reviewed heating firms in Trafford, and noticed you don't yet have a website of your own — just the directory listing.\n\nIf growth is on the agenda, a simple site with a quote form usually pays for itself in saved phone time alone. Happy to show you what that could look like.\n\nBest regards,\n[Owner name]\nNorthlight Digital (fictional demo sender)",
      approvalState: "Awaiting approval",
    },
  },
  {
    id: "LD-2038",
    company: "Alder & Gray Family Law",
    sector: "Legal services",
    location: "Manchester",
    status: "Contact Later",
    confidence: 74,
    mainIssue:
      "The firm's site loads slowly and its contact form asks for sensitive details without explaining how they are handled, which likely suppresses enquiries.",
    evidence: [
      {
        observation:
          "Key pages take noticeably long to load on a throttled connection; large unoptimised images are the main cause.",
        source: "example.com/alder-gray (placeholder)",
      },
      {
        observation:
          "Contact form requests case details with no reassurance about confidentiality alongside the form.",
        source: "example.com/alder-gray/contact (placeholder)",
      },
    ],
    opportunity:
      "Performance fixes plus a redesigned, reassurance-led enquiry flow suited to a sensitive practice area.",
    whyNotHigher:
      "The firm announced a merger last quarter; decision-making may be frozen until the new structure settles.",
    missingInfo: [
      "Post-merger marketing ownership",
      "Timeline for any planned rebrand",
    ],
    sources: [
      "example.com/alder-gray (placeholder)",
      "Legal trade press item (placeholder)",
    ],
    suggestedService: "Site performance overhaul and enquiry-flow redesign",
    nextAction:
      "Marked “Contact Later” — revisit after the merger completes; a re-check is scheduled in the run plan.",
    foundInRun: "RUN-0111",
    outreach: {
      subject: "Enquiry flow on the Alder & Gray site",
      body: "Hi [Name],\n\nCongratulations on the merger. Once things settle, you may want to look at the firm's website — it loads slowly and the enquiry form asks for sensitive details without any confidentiality reassurance, which tends to put people off at the exact moment they need confidence.\n\nWe specialise in exactly this kind of fix. No rush — happy to talk whenever the timing suits.\n\nBest regards,\n[Owner name]\nNorthlight Digital (fictional demo sender)",
      approvalState: "Awaiting approval",
    },
  },
  {
    id: "LD-2037",
    company: "Pennine View Opticians",
    sector: "Optician",
    location: "Salford",
    status: "Rejected",
    confidence: 48,
    mainIssue:
      "Dated website, but the practice appears to be part of a franchise group with centralised marketing.",
    evidence: [
      {
        observation:
          "Footer small print references a national franchise group; branding matches the group's template.",
        source: "example.com/pennine-view (placeholder)",
      },
    ],
    opportunity:
      "Limited — website decisions are almost certainly made at franchise-group level, not locally.",
    whyNotHigher:
      "The buyer's exclusion rules deprioritise franchise locations without local marketing authority; this listing matched that rule after review.",
    missingInfo: ["Confirmation of franchise marketing arrangements"],
    sources: ["example.com/pennine-view (placeholder)"],
    suggestedService: "Not applicable — excluded by configuration",
    nextAction:
      "Rejected by owner. Kept on record so future runs automatically skip this business.",
    foundInRun: "RUN-0109",
    outreach: {
      subject: "(No draft prepared)",
      body: "No outreach draft was prepared. The owner rejected this lead because franchise-group locations without local marketing authority are excluded by the employee's configuration.",
      approvalState: "Rejected by owner",
    },
  },
  {
    id: "LD-2036",
    company: "Whitworth Street Physio",
    sector: "Physiotherapy clinic",
    location: "Manchester",
    status: "New",
    confidence: 78,
    mainIssue:
      "The clinic runs paid ads to a generic homepage with no dedicated landing pages, so ad spend likely converts poorly.",
    evidence: [
      {
        observation:
          "Active search ads observed for three distinct treatment types, all pointing at the homepage.",
        source: "Ad library snapshot (placeholder)",
      },
      {
        observation:
          "No treatment-specific landing pages exist on the site; the homepage mentions services only in a single list.",
        source: "example.com/whitworth-physio (placeholder)",
      },
    ],
    opportunity:
      "Dedicated landing pages per treatment with matched messaging — a well-understood fix for wasted ad spend.",
    whyNotHigher:
      "Actual ad budget and conversion data are unknown; the inefficiency is inferred from structure, not measured.",
    missingInfo: [
      "Monthly ad budget",
      "Current cost per booked appointment",
      "Who manages the ad account",
    ],
    sources: [
      "Ad library snapshot (placeholder)",
      "example.com/whitworth-physio (placeholder)",
    ],
    suggestedService: "Landing-page build-out for paid traffic",
    nextAction:
      "Draft prepared — awaiting owner approval before any contact is made.",
    foundInRun: "RUN-0112",
    outreach: {
      subject: "Your ads deserve better landing pages",
      body: "Hi [Name],\n\nI noticed Whitworth Street Physio is running search ads for several treatments, with all of them landing on your homepage. That usually means paying for clicks that don't convert.\n\nDedicated landing pages per treatment typically fix this quickly. I can share the specific ads we saw and what we'd change — no obligation.\n\nBest regards,\n[Owner name]\nNorthlight Digital (fictional demo sender)",
      approvalState: "Awaiting approval",
    },
  },
  {
    id: "LD-2035",
    company: "Fern & Co. Veterinary Practice",
    sector: "Veterinary",
    location: "Cheadle",
    status: "Approved",
    confidence: 83,
    mainIssue:
      "New-client registrations are handled by a downloadable PDF form, creating friction that competitors have already removed.",
    evidence: [
      {
        observation:
          "Registration requires downloading, printing and returning a PDF form in person.",
        source: "example.com/fern-vets/register (placeholder)",
      },
      {
        observation:
          "Two nearby competing practices offer full online registration.",
        source: "Competitor site comparison (placeholder)",
      },
      {
        observation:
          "Practice posted publicly about wanting to grow its small-animal client base this year.",
        source: "Practice news page (placeholder)",
      },
    ],
    opportunity:
      "Replace the PDF process with an online registration flow, directly supporting the practice's stated growth goal.",
    whyNotHigher:
      "Practice management software may constrain which forms can integrate; integration effort is unknown.",
    missingInfo: [
      "Which practice management system is in use",
      "Volume of new registrations per month",
    ],
    sources: [
      "example.com/fern-vets (placeholder)",
      "Practice news page (placeholder)",
    ],
    suggestedService: "Online registration flow and website refresh",
    nextAction:
      "Approved — owner will send the draft personally and log the reply against this lead.",
    foundInRun: "RUN-0112",
    outreach: {
      subject: "Online registration for Fern & Co.",
      body: "Hi [Name],\n\nI saw the practice's note about growing the small-animal client base this year. One thing that may be working against that: new clients currently have to download and print a PDF to register, while two nearby practices offer it fully online.\n\nWe build simple online registration flows for practices like yours. Happy to outline what's involved.\n\nBest regards,\n[Owner name]\nNorthlight Digital (fictional demo sender)",
      approvalState: "Approved by owner",
    },
  },
  {
    id: "LD-2034",
    company: "Marlowe Estate Agents",
    sector: "Estate agency",
    location: "Eccles",
    status: "New",
    confidence: 57,
    mainIssue:
      "Listings are syndicated to portals but the agency's own site has no valuation funnel, so it competes on portal fees alone.",
    evidence: [
      {
        observation:
          "No instant-valuation or valuation-request feature found anywhere on the site.",
        source: "example.com/marlowe-estates (placeholder)",
      },
      {
        observation:
          "Homepage traffic appears portal-dependent; the site has few pages beyond live listings.",
        source: "Site structure review (placeholder)",
      },
    ],
    opportunity:
      "A valuation-request funnel would give the agency direct vendor leads instead of relying on portals.",
    whyNotHigher:
      "Independent agencies vary widely in appetite for change, and no contact or decision-maker research has been done yet.",
    missingInfo: [
      "Owner or branch manager details",
      "Whether the agency has in-house marketing",
      "Current source of vendor instructions",
    ],
    sources: [
      "example.com/marlowe-estates (placeholder)",
      "Portal listing snapshot (placeholder)",
    ],
    suggestedService: "Vendor valuation funnel",
    nextAction:
      "Complete decision-maker research in the next scheduled run, then draft outreach for approval.",
    foundInRun: "RUN-0111",
    outreach: {
      subject: "(Draft pending research)",
      body: "No outreach draft yet. The employee's configuration requires a named decision-maker before a draft is prepared for owner approval.",
      approvalState: "Awaiting approval",
    },
  },
];

/** Convenience lookups used by the preview UI. */
export const statusSummary: Record<LeadStatus, number> = demoLeads.reduce(
  (acc, lead) => {
    acc[lead.status] += 1;
    return acc;
  },
  {
    New: 0,
    Approved: 0,
    Rejected: 0,
    "Needs More Research": 0,
    "Contact Later": 0,
  } as Record<LeadStatus, number>,
);
