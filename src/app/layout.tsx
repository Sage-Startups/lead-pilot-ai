import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { brand } from "@/config/brand";
import { GoogleAnalytics } from "@/components/google-analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.productName} — Buyer-Owned ${brand.employeeRole} for Sale`,
    template: `%s — ${brand.productName}`,
  },
  description: brand.tagline,
  openGraph: {
    title: `${brand.productName} — Buyer-Owned ${brand.employeeRole} for Sale`,
    description: brand.tagline,
    url: brand.siteUrl,
    siteName: brand.productName,
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.productName} — Buyer-Owned ${brand.employeeRole} for Sale`,
    description: brand.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen bg-ink-950 font-sans antialiased">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
