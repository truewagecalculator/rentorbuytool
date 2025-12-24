"use client";

import { Results } from "@/lib/model/types";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function ResultsSummary({ results, cityPayload }: { results: Results; cityPayload?: any }) {
  const end = results.summary.end;

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm space-y-3">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
        <div>
          <div className="text-sm font-semibold">Summary</div>
          <div className="text-xs text-gray-500">
            City: {cityPayload?.city?.name ?? "—"}{" "}
            <span className="text-gray-400">({cityPayload?.metric?.as_of ?? "no snapshot"})</span>
          </div>
        </div>

        <div className="rounded-xl border px-3 py-2">
          <div className="text-xs text-gray-500">Break-even (base)</div>
          <div className="text-sm font-semibold">
            {results.breakEven ? `Around year ${results.breakEven.startYear}` : "Not reached"}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card title="End Value (Low)" buy={end.min.buy} ri={end.min.rentInvest} />
        <Card title="End Value (Base)" buy={end.mid.buy} ri={end.mid.rentInvest} />
        <Card title="End Value (High)" buy={end.max.buy} ri={end.max.rentInvest} />
      </div>

      <div className="rounded-xl bg-gray-50 p-3">
        <div className="text-xs text-gray-600 font-medium">Top drivers</div>
        <ul className="mt-1 text-xs text-gray-600 list-disc ml-5">
          {results.summary.drivers.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Card({ title, buy, ri }: { title: string; buy: number; ri: number }) {
  return (
    <div className="rounded-2xl border p-3">
      <div className="text-xs text-gray-500">{title}</div>
      <div className="mt-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Buy</span>
          <span className="font-semibold">{money(buy)}</span>
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-gray-600">Rent + Invest</span>
          <span className="font-semibold">{money(ri)}</span>
        </div>
      </div>
    </div>
  );
}
