import { CtaTrio } from "@/components/cta-trio";
import { brand } from "@/config/brand";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.16),transparent_60%)]"
      />
      <div className="relative mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Choose How You Want to Proceed
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
          Purchase the {brand.employeeRole} directly, view the live Flippa
          listing, or contact me to discuss how the employee can be configured
          for your business.
        </p>
        <div className="mt-9">
          <CtaTrio align="center" showTerms />
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-xs leading-relaxed text-slate-500">
          {brand.disclosure}
        </p>
      </div>
    </section>
  );
}
