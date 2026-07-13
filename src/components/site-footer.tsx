import Link from "next/link";
import { Compass } from "lucide-react";
import { brand } from "@/config/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-800 bg-ink-900">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-500/40 bg-accent-500/15">
                <Compass className="h-4.5 w-4.5 text-accent-400" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold">{brand.productName}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {brand.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <h2 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Explore
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/preview" className="text-slate-300 hover:text-white">
                    Dashboard Preview
                  </Link>
                </li>
                <li>
                  <Link href="/assets" className="text-slate-300 hover:text-white">
                    Asset List
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="text-slate-300 hover:text-white">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Legal
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/privacy" className="text-slate-300 hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-slate-300 hover:text-white">
                    Terms of Sale
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-10 border-t border-line-800 pt-6">
          <p className="text-xs leading-relaxed text-slate-500">
            {brand.disclosure}
          </p>
          <p className="mt-3 text-xs text-slate-600">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
