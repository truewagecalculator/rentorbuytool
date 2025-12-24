"use client";

import { useEffect, useMemo, useState } from "react";
import CitySearch from "@/components/CitySearch";
import ScenarioBuilder from "@/components/ScenarioBuilder";
import Charts from "@/components/Charts";
import ResultsSummary from "@/components/ResultsSummary";
import DisclaimerStrip from "@/components/DisclaimerStrip";
import { Inputs, Results } from "@/lib/model/types";
import { project } from "@/lib/model/scenarios";
import { useToast } from "@/components/ToastProvider";

export default function ToolPage() {
  const [citySlug, setCitySlug] = useState("detroit-mi");
  const [cityPayload, setCityPayload] = useState<any>(null);
  const [inputs, setInputs] = useState<Inputs | null>(null);
  const { pushToast } = useToast();

  // Save & Share state
  const [shareTitle, setShareTitle] = useState("");
  const [sharePublic, setSharePublic] = useState(true);
  const [saving, setSaving] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/cities/${citySlug}`);
      const json = await res.json();
      setCityPayload(json);

      const metric = json.metric;
      const rate = json.rate;

      const next: Inputs = {
        horizonYears: 20,
        bedrooms: "1br",

        rentMo: metric
          ? { min: metric.rent_1br_min, mid: metric.rent_1br_mid, max: metric.rent_1br_max }
          : { min: 1200, mid: 1500, max: 1900 },

        rentGrowthPct: { min: 2, mid: 3, max: 5 },

        homePrice: metric
          ? { min: metric.home_value_min, mid: metric.home_value_mid, max: metric.home_value_max }
          : { min: 220000, mid: 280000, max: 360000 },

        downPaymentPct: { min: 5, mid: 10, max: 20 },

        mortgageRatePct: rate
          ? { min: Number(rate.mortgage_30y_min), mid: Number(rate.mortgage_30y_mid), max: Number(rate.mortgage_30y_max) }
          : { min: 5.5, mid: 6.5, max: 7.5 },

        loanTermYears: 30,
        homeAppreciationPct: { min: 1, mid: 3, max: 5 },

        investmentReturnPct: { min: 4, mid: 7, max: 9 },
        inflationPct: { min: 2, mid: 3, max: 4 },

        propTaxRate: metric
          ? { min: Number(metric.prop_tax_rate_min), mid: Number(metric.prop_tax_rate_mid), max: Number(metric.prop_tax_rate_max) }
          : { min: 0.0100, mid: 0.0125, max: 0.0150 },

        insuranceMo: metric
          ? { min: metric.insurance_mo_min, mid: metric.insurance_mo_mid, max: metric.insurance_mo_max }
          : { min: 90, mid: 130, max: 180 },

        utilitiesMo: metric
          ? { min: metric.utilities_mo_min, mid: metric.utilities_mo_mid, max: metric.utilities_mo_max }
          : { min: 120, mid: 180, max: 260 },

        hoaMo: metric
          ? { min: metric.hoa_mo_min, mid: metric.hoa_mo_mid, max: metric.hoa_mo_max }
          : { min: 0, mid: 50, max: 200 },

        maintenancePct: { min: 1.0, mid: 1.5, max: 2.0 },
        closingCostPct: { min: 2.0, mid: 3.0, max: 5.0 },
        sellingCostPct: { min: 5.0, mid: 6.0, max: 8.0 }
      };

      setInputs(next);
      setShareUrl(null);
      setShareError(null);
    })();
  }, [citySlug]);

  useEffect(() => {
    if (!inputs || !cityPayload?.metric) return;
    const m = cityPayload.metric;

    const map: Record<string, any> = {
      studio: { min: m.rent_studio_min, mid: m.rent_studio_mid, max: m.rent_studio_max },
      "1br": { min: m.rent_1br_min, mid: m.rent_1br_mid, max: m.rent_1br_max },
      "2br": { min: m.rent_2br_min, mid: m.rent_2br_mid, max: m.rent_2br_max },
      "3br": { min: m.rent_3br_min, mid: m.rent_3br_mid, max: m.rent_3br_max }
    };

    const nextRent = map[inputs.bedrooms];
    if (nextRent?.mid) setInputs({ ...inputs, rentMo: nextRent });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputs?.bedrooms, cityPayload?.metric?.as_of]);

  const results: Results | null = useMemo(() => {
    if (!inputs) return null;
    return project(inputs);
  }, [inputs]);

  const horizonLabel =
  inputs ? `${inputs.horizonYears}yr scenario` : "Scenario";

  const cityName = cityPayload?.city?.name
    ? `${cityPayload.city.name}${cityPayload.city.state ? `, ${cityPayload.city.state}` : ""}`
    : "—";

  async function saveScenario() {
    if (!inputs || !results) return;

    setSaving(true);
    setShareError(null);
    setShareUrl(null);

    try {
      const res = await fetch("/api/scenarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          citySlug,
          title: shareTitle?.trim() || `${cityName} — ${inputs.horizonYears}yr scenario`,
          inputs,
          isPublic: sharePublic
        })
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to save scenario");

      const url = `${window.location.origin}/share/${json.id}`;
      setShareUrl(url);
      pushToast({ type: "success", title: "Scenario saved", message: sharePublic ? "Share link created." : "Saved privately." });
    } catch (e: any) {
      setShareError(e?.message || "Failed to save scenario");
      pushToast({ type: "error", title: "Save failed", message: e?.message || "Failed to save scenario." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="p-4">
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Bar */}
        <div className="rounded-3xl border bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Rent vs Buy vs Rent + Invest</h1>
              <p className="mt-1 text-sm text-gray-600">
                Location-based scenario modeling. Transparent ranges. Not advice.
              </p>
              <div className="mt-2 text-xs text-gray-500">
                Loaded city: <span className="font-medium text-gray-700">{cityName}</span>{" "}
                <span className="text-gray-400">
                  {cityPayload?.metric?.as_of
                    ? `(snapshot: ${cityPayload.metric.as_of}, ${cityPayload.metric.confidence ?? "medium"})`
                    : "(no snapshot yet)"}
                </span>
              </div>
            </div>

            <div className="w-full md:w-[380px]">
              <CitySearch onSelectSlug={setCitySlug} />
            </div>
          </div>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-4">
            <div className="rounded-3xl border bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold">Inputs</div>
              <div className="mt-1 text-xs text-gray-500">
                Use low/base/high to reflect uncertainty. Small changes can flip outcomes.
              </div>
            </div>

            {inputs && <ScenarioBuilder inputs={inputs} onChange={setInputs} cityPayload={cityPayload} />}
          </aside>

          {/* Main */}
          <section className="lg:col-span-2 space-y-4">
            {!results ? (
              <div className="rounded-3xl border bg-white p-8 shadow-sm">
                <div className="text-sm text-gray-600">Loading scenario…</div>
              </div>
            ) : (
              <>
                <ResultsSummary results={results} cityPayload={cityPayload} />
                <Charts results={results} />

                {/* Save & Share */}
                <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-4">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold">Save & Share</div>
                      <div className="mt-1 text-xs text-gray-500">
                        Create a share link for this scenario (inputs + outputs). Avoid putting sensitive information in titles.
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {sharePublic ? "Public link" : "Private (no share page)"}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="md:col-span-2">
                      <label className="text-xs text-gray-600">
                        Scenario title
                        <input
                          value={shareTitle}
                          onChange={(e) => setShareTitle(e.target.value)}
                          placeholder={`${cityName} — ${horizonLabel}`}
                          className="mt-1 w-full rounded-xl border px-3 py-2 text-sm"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="text-xs text-gray-600">
                        Visibility
                        <select
                          value={sharePublic ? "public" : "private"}
                          onChange={(e) => setSharePublic(e.target.value === "public")}
                          className="mt-1 w-full rounded-xl border px-3 py-2 text-sm"
                        >
                          <option value="public">Public (shareable link)</option>
                          <option value="private">Private (saved only)</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                    <button
                      onClick={saveScenario}
                      disabled={saving}
                      className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 disabled:opacity-60"
                    >
                      {saving ? "Saving…" : "Save scenario"}
                    </button>

                    <div className="text-xs text-gray-500">
                      Saves a snapshot of inputs + computed results.
                    </div>
                  </div>

                  {shareError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                      {shareError}
                    </div>
                  )}

                  {shareUrl && sharePublic && (
                    <div className="rounded-2xl bg-gray-50 p-4">
                      <div className="text-xs text-gray-600 font-semibold">Share link</div>
                      <div className="mt-2 flex flex-col md:flex-row gap-2 md:items-center">
                        <input
                          readOnly
                          value={shareUrl}
                          className="w-full rounded-xl border bg-white px-3 py-2 text-sm"
                        />
                        <button
                          onClick={() => {
                            if (!shareUrl) return;
                            navigator.clipboard.writeText(shareUrl);
                            pushToast({ type: "success", title: "Copied", message: "Share link copied to clipboard." });
                            }}
                          className="rounded-xl border bg-white px-4 py-2 text-sm font-semibold shadow-sm hover:bg-gray-50"
                        >
                          Copy
                        </button>
                        <a
                          href={shareUrl}
                          className="rounded-xl border bg-white px-4 py-2 text-sm font-semibold shadow-sm hover:bg-gray-50 text-center"
                        >
                          Open
                        </a>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">
                        Anyone with the link can view this scenario.
                      </div>
                    </div>
                  )}

                  {shareUrl && !sharePublic && (
                    <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-700">
                      Saved privately. Since it’s not public, a share page will return “Not public”.
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border bg-white p-5 shadow-sm">
                  <div className="text-sm font-semibold">How to interpret this</div>
                  <ul className="mt-2 list-disc ml-5 text-sm text-gray-700 space-y-1">
                    <li><b>Buy</b> is modeled as saleable equity (home value − mortgage balance − selling costs).</li>
                    <li><b>Rent + Invest</b> invests the down payment + closing costs and monthly savings from renting vs owning.</li>
                    <li>Base curves are not predictions — they’re “what-if” trajectories based on your assumptions.</li>
                  </ul>
                </div>
              </>
            )}
          </section>
        </div>

        <DisclaimerStrip />
      </div>
    </main>
  );
}
