import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Terms of Sale",
  description: `Terms for the one-off sale of the ${brand.productName}. Placeholder pending legal review.`,
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Sale" updated="July 2026">
      <section>
        <h2>Nature of the sale</h2>
        <ul>
          <li>
            The {brand.productName} is sold as a one-off digital asset: one
            configured AI Lead Finder employee, its source code, an
            independent deployment and the documentation described on the{" "}
            asset list page. It is not a subscription service.
          </li>
          <li>
            The transaction itself is conducted through the marketplace
            listing, under that marketplace&apos;s own terms, and completed by
            a written transfer agreement between buyer and seller.
          </li>
        </ul>
      </section>
      <section>
        <h2>Pre-revenue asset; no performance guarantees</h2>
        <ul>
          <li>The asset is pre-revenue software.</li>
          <li>
            The seller makes no guarantee of leads, sales, revenue, savings or
            return on investment. All figures produced by the on-site
            calculator are illustrative and based on numbers you enter.
          </li>
          <li>
            All dashboard content shown on this site is fictional
            demonstration data.
          </li>
        </ul>
      </section>
      <section>
        <h2>What transfers and what doesn&apos;t</h2>
        <ul>
          <li>
            Included: the items listed on the asset list page, delivered
            during handover, plus {brand.supportPeriod} of defined post-sale
            support.
          </li>
          <li>
            Excluded: automatic outreach sending, unlimited integrations,
            guaranteed outcomes, indefinite management, and any access to the
            seller&apos;s private GrowthAgent environment, data or credentials.
          </li>
          <li>
            Ongoing running costs (hosting, AI API usage) are the buyer&apos;s
            responsibility under the buyer&apos;s own provider accounts.
          </li>
        </ul>
      </section>
      <section>
        <h2>Responsible use</h2>
        <p>
          The included system drafts outreach but never sends it
          automatically; a human must approve every message. The buyer is
          responsible for using the system lawfully in their jurisdiction,
          including compliance with anti-spam, marketing and data protection
          rules applicable to their outreach.
        </p>
      </section>
      <section>
        <h2>Website content</h2>
        <p>
          Content on this site is provided for information during the sale
          process and may be updated or withdrawn at any time. Nothing on this
          site constitutes financial, legal or investment advice.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be raised through the sale listing.
          [Seller: replace with a monitored contact email and governing-law
          clause on legal advice before launch.]
        </p>
      </section>
    </LegalPage>
  );
}
