import Script from "next/script";

/**
 * Google Analytics (gtag.js), loaded the App-Router way via next/script with
 * the "afterInteractive" strategy so it never blocks first paint.
 *
 * The measurement ID comes from NEXT_PUBLIC_GA_MEASUREMENT_ID, falling back to
 * the site's configured ID. When neither is set, nothing renders — so preview
 * and local builds stay analytics-free unless you opt in.
 */
const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-QEWRNBY2BQ";

export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
