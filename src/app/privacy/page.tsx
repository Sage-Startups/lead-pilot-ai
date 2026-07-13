import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for the ${brand.productName} sales website. Placeholder pending legal review.`,
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="July 2026">
      <section>
        <h2>What this site is</h2>
        <p>
          This website advertises a one-off sale of a digital software asset
          (the “{brand.productName}”). It is an informational marketing site.
          It has no user accounts, no login and no payment processing.
        </p>
      </section>
      <section>
        <h2>Data we collect</h2>
        <ul>
          <li>
            We do not ask you to submit personal information anywhere on this
            site. There are no contact forms, newsletters or sign-ups.
          </li>
          <li>
            Our hosting provider may record standard server logs (IP address,
            user agent, pages requested) for security and reliability purposes.
          </li>
          <li>
            The illustrative economics calculator runs entirely in your
            browser. Figures you enter are never transmitted or stored.
          </li>
          <li>
            The dashboard preview uses fictional demonstration data only and
            makes no network calls.
          </li>
        </ul>
      </section>
      <section>
        <h2>Cookies and analytics</h2>
        <p>
          This site sets no marketing cookies and, as shipped, includes no
          analytics. If the seller later adds an analytics tool, this policy
          must be updated first to describe it.
        </p>
      </section>
      <section>
        <h2>Third-party links</h2>
        <p>
          Links to the sale listing lead to a third-party marketplace
          (Flippa), which has its own privacy policy. We are not responsible
          for the practices of external sites.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Privacy questions about this site can be raised through the sale
          listing. [Seller: replace with a monitored contact email before
          launch.]
        </p>
      </section>
    </LegalPage>
  );
}
