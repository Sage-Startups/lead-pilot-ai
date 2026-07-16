/**
 * Central brand configuration.
 *
 * Every repeated name, label, link and product term used across the site
 * lives here so the seller can rebrand the whole site from one file.
 *
 * SECURITY: keep this file free of secrets. It is bundled into the public
 * client build. Never reference private GrowthAgent credentials, prompts,
 * data or infrastructure here.
 */

export const brand = {
  /** Public brand / product name shown in the header, footer and metadata. */
  name: "LeadPilot",

  /** Full product name used in headlines and metadata. */
  productName: "LeadPilot AI Employee",

  /** The role label used everywhere the employee is described. */
  employeeRole: "AI Lead Finder",

  /** Short tagline used in metadata and the footer. */
  tagline:
    "A buyer-owned AI Lead Finder employee, configured for one business and sold as a one-off digital asset.",

  /**
   * Flippa listing URL. NEXT_PUBLIC_FLIPPA_LISTING_URL (or the legacy
   * NEXT_PUBLIC_FLIPPA_URL) overrides this if set (see .env.example).
   */
  flippaUrl:
    process.env.NEXT_PUBLIC_FLIPPA_LISTING_URL ??
    process.env.NEXT_PUBLIC_FLIPPA_URL ??
    "https://flippa.com/13438136-ai-lead-finder-employee-with-private-dashboard-and-custom-deployment-the-new-ai-employee-world-not-a-agent-or-bot-earn-with-1-click",

  /**
   * Stripe-hosted Payment Link for the one-off direct purchase.
   * Public checkout URL only — never put Stripe secret keys anywhere in
   * this repo. When unset, the Buy Direct button renders disabled with a
   * "being configured" note.
   */
  stripePaymentLink: process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK ?? "",

  /**
   * Canonical site URL for metadata, sitemap and robots.
   * Set NEXT_PUBLIC_SITE_URL after you deploy.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://leadpilot.example.com",

  /** Included post-sale support period, referenced across the site. */
  supportPeriod: "30 days",

  /** Currency symbol used by the illustrative economics calculator. */
  currencySymbol: "$",

  /** Label applied to every piece of fictional dashboard content. */
  demoBadgeLabel: "Demonstration Data",

  /** Name of the fictional demo employee shown in the dashboard preview. */
  demoEmployeeName: "Ava",

  /** Fictional example schedule shown in the preview and copy. */
  demoSchedule: "Weekdays at 08:00 (Europe/London)",

  /** Repeated product labels, centralised for quick rebranding. */
  labels: {
    dashboard: "Operations Dashboard",
    runs: "Research Runs",
    leads: "Leads",
    outreach: "Outreach Drafts",
    approvals: "Approval Queue",
    evidence: "Evidence",
    confidence: "Confidence",
  },

  /** Footer / legal disclosure shown on every page. */
  disclosure:
    "Pre-revenue AI software project. Demonstration data is fictional. Buyer-specific deployment is completed after purchase. Human approval is required before prospect contact.",

  /** One-line trust strip under the hero CTAs. */
  trustLine:
    "One-off purchase • Independent deployment • Source code and handover included • No forced monthly subscription",
} as const;

export type Brand = typeof brand;
