"use client";

import { useState } from "react";
import RangeSlider from "./RangeSlider";
import { Inputs, Range } from "@/lib/model/types";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function ScenarioBuilder({
  inputs,
  onChange,
  cityPayload
}: {
  inputs: Inputs;
  onChange: (v: Inputs) => void;
  cityPayload?: any;
}) {
  const [open, setOpen] = useState({ rent: true, buy: true, invest: true, costs: false });

  const set = <K extends keyof Inputs>(key: K, v: Inputs[K]) => onChange({ ...inputs, [key]: v });
  const setRange = (key: keyof Inputs, v: Range) => onChange({ ...inputs, [key]: v } as Inputs);

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <div className="text-sm font-semibold">Scenario Builder</div>
        <div className="mt-1 text-xs text-gray-500">
          City defaults are estimates. Adjust any value. Educational modeling only.
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="text-xs text-gray-600">
            Horizon (years)
            <select
              value={inputs.horizonYears}
              onChange={(e) => set("horizonYears", Number(e.target.value))}
              className="mt-1 w-full rounded-lg border px-2 py-1 text-sm"
            >
              {[5, 10, 15, 20, 25, 30].map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </label>

          <label className="text-xs text-gray-600">
            Bedrooms
            <select
              value={inputs.bedrooms}
              onChange={(e) => set("bedrooms", e.target.value as any)}
              className="mt-1 w-full rounded-lg border px-2 py-1 text-sm"
            >
              <option value="studio">Studio</option>
              <option value="1br">1 BR</option>
              <option value="2br">2 BR</option>
              <option value="3br">3 BR</option>
            </select>
          </label>
        </div>

        <div className="mt-3 rounded-xl bg-gray-50 p-3">
          <div className="text-xs text-gray-600">
            Loaded city: <span className="font-medium">{cityPayload?.city?.name ?? "—"}</span>{" "}
            <span className="text-gray-400">({cityPayload?.metric?.as_of ?? "no snapshot"})</span>
          </div>
          <div className="text-xs text-gray-600 mt-1">
            Confidence: <span className="font-medium">{cityPayload?.metric?.confidence ?? "—"}</span>
          </div>
        </div>
      </div>

      <Section title="Rent Assumptions" open={open.rent} onToggle={() => setOpen({ ...open, rent: !open.rent })}>
        <RangeSlider label="Monthly rent" value={inputs.rentMo} onChange={(v) => setRange("rentMo", v)} step={25} min={0} max={20000} format={money} />
        <RangeSlider label="Rent growth (annual %)" value={inputs.rentGrowthPct} onChange={(v) => setRange("rentGrowthPct", v)} step={0.1} min={-10} max={20} suffix="%" />
      </Section>

      <Section title="Buy Assumptions" open={open.buy} onToggle={() => setOpen({ ...open, buy: !open.buy })}>
        <RangeSlider label="Home price" value={inputs.homePrice} onChange={(v) => setRange("homePrice", v)} step={1000} min={0} max={5000000} format={money} />
        <RangeSlider label="Down payment (%)" value={inputs.downPaymentPct} onChange={(v) => setRange("downPaymentPct", v)} step={0.5} min={0} max={100} suffix="%" />
        <RangeSlider label="Mortgage rate (annual %)" value={inputs.mortgageRatePct} onChange={(v) => setRange("mortgageRatePct", v)} step={0.05} min={0} max={20} suffix="%" />

        <label className="text-xs text-gray-600">
          Loan term (years)
          <select
            value={inputs.loanTermYears}
            onChange={(e) => set("loanTermYears", Number(e.target.value))}
            className="mt-1 w-full rounded-lg border px-2 py-1 text-sm"
          >
            {[15, 20, 30].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <RangeSlider label="Home appreciation (annual %)" value={inputs.homeAppreciationPct} onChange={(v) => setRange("homeAppreciationPct", v)} step={0.1} min={-20} max={30} suffix="%" />
      </Section>

      <Section title="Invest Assumptions" open={open.invest} onToggle={() => setOpen({ ...open, invest: !open.invest })}>
        <RangeSlider label="Investment return (annual %)" value={inputs.investmentReturnPct} onChange={(v) => setRange("investmentReturnPct", v)} step={0.1} min={-20} max={30} suffix="%" />
      </Section>

      <Section title="Ownership Costs" open={open.costs} onToggle={() => setOpen({ ...open, costs: !open.costs })}>
        <div className="rounded-xl border bg-white p-3 shadow-sm">
          <div className="text-sm font-medium">Property tax rate (annual)</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {(["min", "mid", "max"] as const).map((k) => (
              <div key={k}>
                <div className="text-[11px] text-gray-500">{k === "mid" ? "Base" : k === "min" ? "Low" : "High"}</div>
                <input
                  type="number"
                  step={0.0001}
                  value={inputs.propTaxRate[k]}
                  onChange={(e) =>
                    onChange({
                      ...inputs,
                      propTaxRate: { ...inputs.propTaxRate, [k]: Number(e.target.value) }
                    })
                  }
                  className="mt-1 w-full rounded-lg border px-2 py-1 text-sm"
                />
              </div>
            ))}
          </div>
          <div className="mt-2 text-xs text-gray-500">Effective rate (example: 0.0125 = 1.25% per year)</div>
        </div>

        <RangeSlider label="Insurance (monthly)" value={inputs.insuranceMo} onChange={(v) => setRange("insuranceMo", v)} step={5} min={0} max={3000} format={money} />
        <RangeSlider label="Utilities (monthly)" value={inputs.utilitiesMo} onChange={(v) => setRange("utilitiesMo", v)} step={5} min={0} max={3000} format={money} />
        <RangeSlider label="HOA (monthly)" value={inputs.hoaMo} onChange={(v) => setRange("hoaMo", v)} step={5} min={0} max={3000} format={money} />
        <RangeSlider label="Maintenance (% of home value annually)" value={inputs.maintenancePct} onChange={(v) => setRange("maintenancePct", v)} step={0.1} min={0} max={10} suffix="%" />
        <RangeSlider label="Closing costs (% of purchase)" value={inputs.closingCostPct} onChange={(v) => setRange("closingCostPct", v)} step={0.1} min={0} max={10} suffix="%" />
        <RangeSlider label="Selling costs (% of sale)" value={inputs.sellingCostPct} onChange={(v) => setRange("sellingCostPct", v)} step={0.1} min={0} max={15} suffix="%" />
      </Section>
    </div>
  );
}

function Section({
  title,
  open,
  onToggle,
  children
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-white p-3 shadow-sm">
      <button onClick={onToggle} className="w-full flex items-center justify-between">
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-gray-500">{open ? "Hide" : "Show"}</div>
      </button>
      {open && <div className="mt-3 space-y-3">{children}</div>}
    </div>
  );
}
