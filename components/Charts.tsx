"use client";

import { Results } from "@/lib/model/types";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function Charts({ results }: { results: Results }) {
  const data = results.band.mid
    .filter((p) => p.month % 12 === 0)
    .map((p) => ({
      year: p.year,
      Buy: Math.round(p.buy_netWorth),
      "Rent+Invest": Math.round(p.rentInvest_netWorth),
      Rent: Math.round(p.rent_netWorth)
    }));

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="text-sm font-semibold">Net Worth Over Time (Base)</div>
      <div className="mt-1 text-xs text-gray-500">Modeled estimates from your assumptions (ranges).</div>

      <div className="mt-4 h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid />
            <XAxis dataKey="year" />
            <YAxis tickFormatter={(v) => money(Number(v))} width={90} />
            <Tooltip formatter={(v) => money(Number(v))} />
            <Line type="monotone" dataKey="Buy" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Rent+Invest" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Rent" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
