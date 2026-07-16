"use client";

import { useId, useState } from "react";
import { CheckCircle2, Loader2, MailQuestion, Send } from "lucide-react";
import { Section } from "@/components/ui/section";
import { brand } from "@/config/brand";

type FormStatus = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-lg border border-line-800 bg-ink-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-accent-500";

export function ContactSection() {
  const baseId = useId();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldError, setFieldError] = useState("");

  const id = (field: string) => `${baseId}-${field}`;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || status === "success") return; // no duplicate submissions

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      website: String(data.get("website") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      consent: data.get("consent") === "on",
      // Honeypot — humans never see or fill this field.
      confirm_email: String(data.get("confirm_email") ?? ""),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setFieldError("Please complete your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setFieldError("Please enter a valid email address.");
      return;
    }
    if (!payload.consent) {
      setFieldError(
        "Please confirm you're happy for me to respond to your enquiry.",
      );
      return;
    }

    setFieldError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMessage(
          body.error ??
            "Sorry — your enquiry could not be sent. Please try again, or get in touch through the Flippa listing.",
        );
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorMessage(
        "Sorry — your enquiry could not be sent. Please check your connection and try again, or get in touch through the Flippa listing.",
      );
      setStatus("error");
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Discuss your requirements first."
      intro="Tell me about your business and what you want the employee to do. Serious buyers can also request the documentation index and a live walkthrough before committing."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-line-800 bg-panel-900 p-6 sm:p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-500/30 bg-accent-500/10">
              <MailQuestion className="h-5 w-5 text-accent-400" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-white">
              What happens next
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-400">
              <li>
                Your enquiry goes directly to the seller — it is never shared
                or added to a mailing list.
              </li>
              <li>
                You&apos;ll get a considered reply about fit, configuration and
                the handover process, using the details you provide.
              </li>
              <li>
                Prefer the marketplace? You can also ask questions through the
                Flippa listing.
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          {status === "success" ? (
            <div
              role="status"
              className="flex h-full flex-col items-start justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-6 sm:p-8"
            >
              <CheckCircle2 className="h-8 w-8 text-emerald-300" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                Enquiry received
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                Thanks — your enquiry has been received. I&apos;ll review your
                requirements and respond using the details provided.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative rounded-xl border border-line-800 bg-panel-900 p-6 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={id("name")}
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Full name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id={id("name")}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={120}
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor={id("email")}
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Email address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id={id("email")}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={200}
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor={id("company")}
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Company name{" "}
                    <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id={id("company")}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    maxLength={160}
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label
                    htmlFor={id("website")}
                    className="mb-1.5 block text-sm font-medium text-slate-200"
                  >
                    Website{" "}
                    <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id={id("website")}
                    name="website"
                    type="url"
                    autoComplete="url"
                    placeholder="https://"
                    maxLength={200}
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor={id("message")}
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Tell me about your business, target market and what you would
                  like the {brand.employeeRole} to do.{" "}
                  <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id={id("message")}
                  name="message"
                  required
                  rows={5}
                  maxLength={4000}
                  className={`${inputClasses} resize-y`}
                />
              </div>

              {/* Honeypot — hidden from humans, tempting to bots */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor={id("confirm-email")}>Confirm email</label>
                <input
                  id={id("confirm-email")}
                  name="confirm_email"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="mt-4 flex items-start gap-2.5">
                <input
                  id={id("consent")}
                  name="consent"
                  type="checkbox"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-line-700 bg-ink-900 accent-accent-500"
                />
                <label
                  htmlFor={id("consent")}
                  className="text-sm leading-relaxed text-slate-400"
                >
                  I&apos;m happy for you to respond to this enquiry using the
                  details I&apos;ve provided. <span className="text-rose-400">*</span>
                </label>
              </div>

              <div aria-live="polite" className="mt-4 min-h-5">
                {fieldError && (
                  <p className="text-sm text-rose-300">{fieldError}</p>
                )}
                {status === "error" && (
                  <p className="text-sm text-rose-300">{errorMessage}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 motion-safe:animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4.5 w-4.5" aria-hidden="true" />
                    Send Enquiry
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
