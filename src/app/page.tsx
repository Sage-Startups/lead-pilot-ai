import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/landing/hero";
import { DashboardShowcase } from "@/components/landing/dashboard-showcase";
import { WorkingDay } from "@/components/landing/working-day";
import { Evidence } from "@/components/landing/evidence";
import { OneBuyer } from "@/components/landing/one-buyer";
import { EconomicsCalculator } from "@/components/landing/economics-calculator";
import { QualityControl } from "@/components/landing/quality-control";
import { BuyerReceives } from "@/components/landing/buyer-receives";
import { Ownership } from "@/components/landing/ownership";
import { Faq } from "@/components/landing/faq";
import { ContactSection } from "@/components/landing/contact-section";
import { FinalCta } from "@/components/landing/final-cta";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <DashboardShowcase />
        <WorkingDay />
        <Evidence />
        <OneBuyer />
        <EconomicsCalculator />
        <QualityControl />
        <BuyerReceives />
        <Ownership />
        <Faq />
        <ContactSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
