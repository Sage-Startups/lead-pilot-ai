import { Handshake, Wrench } from "lucide-react";
import { Section } from "@/components/ui/section";
import { brand } from "@/config/brand";

export function Ownership() {
  return (
    <Section
      id="ownership"
      eyebrow="Ownership & Optional Support"
      title="Yours to run. Help available if you want it."
      intro="This is a transfer of ownership, not a dependency. After handover you hold the code, the deployment and the documentation."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-line-800 bg-panel-900 p-6 sm:p-7">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-500/30 bg-accent-500/10">
            <Handshake className="h-5 w-5 text-accent-400" aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-base font-semibold text-white">
            Self-manage after handover
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            The operating documents, environment guide and recorded walkthrough
            are written so a competent buyer — or their technical contact — can
            run the employee independently: adjusting targeting, reviewing
            leads, approving outreach and managing the deployment. The included{" "}
            {brand.supportPeriod} support period covers handover questions and
            setup issues.
          </p>
        </div>

        <div className="rounded-xl border border-line-800 bg-panel-900 p-6 sm:p-7">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-500/30 bg-accent-500/10">
            <Wrench className="h-5 w-5 text-accent-400" aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-base font-semibold text-white">
            Optional ongoing support
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            If you&apos;d rather not manage it yourself, ongoing maintenance,
            configuration changes or further development can be agreed
            separately after the sale — entirely optional, at terms you both
            negotiate. There is no forced monthly subscription and no lock-in:
            declining ongoing support never affects what you own.
          </p>
        </div>
      </div>
    </Section>
  );
}
