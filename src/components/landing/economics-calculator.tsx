"use client";

import { useId, useState } from "react";
import { Calculator, Info } from "lucide-react";
import { Section } from "@/components/ui/section";
import { brand } from "@/config/brand";

interface CalculatorInput {
  key: string;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  prefix?: string;
  suffix?: string;
}

const inputs: CalculatorInput[] = [
  {
    key: "hoursPerWeek",
    label: "Manual research hours per week",
    hint: "Time you (or staff) currently spend finding and checking prospects.",
    min: 0,
    max: 40,
    step: 1,
    defaultValue: 6,
    suffix: "hrs",
  },
  {
    key: "hourlyCost",
    label: "Hourly cost of that time",
    hint: "Salary, contractor rate or the value of your own time.",
    min: 0,
    max: 200,
    step: 5,
    defaultValue: 30,
    prefix: brand.currencySymbol,
  },
  {
    key: "weeksPerMonth",
    label: "Working weeks per month",
    hint: "Most businesses use 4 or 4.33.",
    min: 1,
    max: 5,
    step: 0.5,
    defaultValue: 4,
    suffix: "wks",
  },
  {
    key: "softwareCost",
    label: "Estimated monthly software / API cost",
    hint: "Your estimate for hosting and AI API usage after handover. This varies with usage and provider pricing — it is not fixed.",
    min: 0,
    max: 500,
    step: 10,
    defaultValue: 60,
    prefix: brand.currencySymbol,
  },
  {
    key: "leadsReviewed",
    label: "Potential qualified leads reviewed per month",
    hint: "How many evidence-backed leads you might realistically review.",
    min: 0,
    max: 200,
    step: 5,
    defaultValue: 40,
  },
  {
    key: "clientValue",
    label: "Average gross value of one won client",
    hint: "Your own figure — first project value or first-year value.",
    min: 0,
    max: 50000,
    step: 250,
    defaultValue: 2500,
    prefix: brand.currencySymbol,
  },
];

type Values = Record<string, number>;

const defaultValues: Values = Object.fromEntries(
  inputs.map((input) => [input.key, input.defaultValue]),
);

function formatMoney(value: number): string {
  return `${brand.currencySymbol}${Math.round(value).toLocaleString("en-GB")}`;
}

export function EconomicsCalculator() {
  const [values, setValues] = useState<Values>(defaultValues);
  const baseId = useId();

  const hoursPerMonth = values.hoursPerWeek * values.weeksPerMonth;
  const manualCost = hoursPerMonth * values.hourlyCost;
  const operatingDifference = manualCost - values.softwareCost;
  const revenueScenario = values.clientValue;

  const setValue = (key: string, raw: string) => {
    const parsed = Number(raw);
    setValues((prev) => ({
      ...prev,
      [key]: Number.isFinite(parsed) ? parsed : 0,
    }));
  };

  return (
    <Section
      id="economics"
      eyebrow="Illustrative Economics"
      title="Compare it against the time you spend today."
      intro="Adjust every figure below to match your own business. This is a thinking tool, not a promise — the results are illustrative only and depend entirely on the numbers you enter."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Inputs */}
        <form
          className="space-y-5 rounded-xl border border-line-800 bg-panel-900 p-5 sm:p-6 lg:col-span-3"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="flex items-center gap-2">
            <Calculator className="h-4.5 w-4.5 text-accent-400" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-white">
              Your figures — every one is editable
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {inputs.map((input) => {
              const id = `${baseId}-${input.key}`;
              return (
                <div key={input.key}>
                  <label
                    htmlFor={id}
                    className="block text-sm font-medium text-slate-200"
                  >
                    {input.label}
                  </label>
                  <div className="mt-2 flex items-center gap-3">
                    <input
                      id={id}
                      type="range"
                      min={input.min}
                      max={input.max}
                      step={input.step}
                      value={values[input.key]}
                      onChange={(event) => setValue(input.key, event.target.value)}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line-700 accent-accent-500"
                    />
                    <output
                      htmlFor={id}
                      className="w-24 shrink-0 rounded-md border border-line-800 bg-ink-900 px-2 py-1.5 text-right font-mono text-sm text-white"
                    >
                      {input.prefix ?? ""}
                      {values[input.key].toLocaleString("en-GB")}
                      {input.suffix ? ` ${input.suffix}` : ""}
                    </output>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {input.hint}
                  </p>
                </div>
              );
            })}
          </div>
        </form>

        {/* Outputs */}
        <div className="space-y-3 lg:col-span-2">
          <div className="rounded-xl border border-line-800 bg-panel-900 p-5">
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
              Current manual research cost
            </p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {formatMoney(manualCost)}
              <span className="text-sm font-normal text-slate-500"> / month</span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {hoursPerMonth.toLocaleString("en-GB")} hours ×{" "}
              {formatMoney(values.hourlyCost)}/hr
            </p>
          </div>

          <div className="rounded-xl border border-accent-500/30 bg-accent-600/10 p-5">
            <p className="text-xs font-medium tracking-wide text-accent-400 uppercase">
              Illustrative operating difference
            </p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {operatingDifference >= 0 ? "" : "−"}
              {formatMoney(Math.abs(operatingDifference))}
              <span className="text-sm font-normal text-slate-400"> / month</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Manual cost minus your estimated software/API cost. Actual
              running costs vary with usage and provider pricing.
            </p>
          </div>

          <div className="rounded-xl border border-line-800 bg-panel-900 p-5">
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
              Hours potentially released
            </p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {hoursPerMonth.toLocaleString("en-GB")}
              <span className="text-sm font-normal text-slate-500"> hrs / month</span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Time you could redirect to reviewing leads and winning work.
            </p>
          </div>

          <div className="rounded-xl border border-line-800 bg-panel-900 p-5">
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
              Optional revenue scenario
            </p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {formatMoney(revenueScenario)}
              <span className="text-sm font-normal text-slate-500"> gross</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              If just one of the {values.leadsReviewed.toLocaleString("en-GB")}{" "}
              leads you review in a month became a client at your average value.
              Winning clients depends on your sales process — not the software.
            </p>
          </div>

          <p className="flex items-start gap-2 rounded-lg border border-amber-400/30 bg-amber-400/5 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            All results are illustrative, based only on the editable figures
            you enter. Not a forecast or guarantee of savings, leads or
            revenue.
          </p>
        </div>
      </div>
    </Section>
  );
}
