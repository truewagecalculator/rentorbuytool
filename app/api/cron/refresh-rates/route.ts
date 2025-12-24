import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/db/supabaseServer";

function requireCronAuth(req: Request) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  return !!process.env.CRON_SECRET && token === process.env.CRON_SECRET;
}

async function fredLatest(seriesId: string) {
  const apiKey = process.env.FRED_API_KEY!;
  const url =
    `https://api.stlouisfed.org/fred/series/observations` +
    `?series_id=${encodeURIComponent(seriesId)}` +
    `&api_key=${encodeURIComponent(apiKey)}` +
    `&file_type=json` +
    `&sort_order=desc` +
    `&limit=1`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`FRED error ${res.status}`);
  const json = await res.json();
  const obs = json?.observations?.[0];
  const value = Number(obs?.value);
  const date = obs?.date; // YYYY-MM-DD
  if (!date || Number.isNaN(value)) throw new Error("Bad FRED response");
  return { date, value };
}

export async function POST(req: Request) {
  if (!requireCronAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!process.env.FRED_API_KEY) return NextResponse.json({ error: "Missing FRED_API_KEY" }, { status: 500 });

  const sb = supabaseServer();

  const { date, value } = await fredLatest("MORTGAGE30US");

  // Store as a range (min/mid/max) so your UI stays consistent.
  // Tight band by default; user can widen in tool.
  const mid = value;
  const min = Math.max(0, mid - 0.5);
  const max = mid + 0.5;

  const { error } = await sb.from("rates_monthly").upsert(
    {
      as_of: date,
      mortgage_30y_min: min,
      mortgage_30y_mid: mid,
      mortgage_30y_max: max,
      source: "FRED: MORTGAGE30US"
    },
    { onConflict: "as_of" }
  );

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, as_of: date, mid });
}
