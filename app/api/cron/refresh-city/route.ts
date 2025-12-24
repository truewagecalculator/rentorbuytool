import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/db/supabaseServer";

function requireCronAuth(req: Request) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!process.env.CRON_SECRET || token !== process.env.CRON_SECRET) {
    return false;
  }
  return true;
}

async function rentcastGet(path: string) {
  const res = await fetch(`https://api.rentcast.io/v1${path}`, {
    headers: { "X-Api-Key": process.env.RENTCAST_API_KEY! }
  });
  if (!res.ok) throw new Error(`RentCast error ${res.status}`);
  return res.json();
}

// Simple helper to turn a single point estimate into a range
function bandFromPoint(x: number, pctLow = 0.9, pctHigh = 1.1) {
  return { min: x * pctLow, mid: x, max: x * pctHigh };
}

export async function POST(req: Request) {
  if (!requireCronAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!process.env.RENTCAST_API_KEY) {
    return NextResponse.json({ error: "Missing RENTCAST_API_KEY" }, { status: 500 });
  }

  const sb = supabaseServer();
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");

  // pull one city or all
  const { data: cities, error } = slug
    ? await sb.from("cities").select("*").eq("slug", slug)
    : await sb.from("cities").select("*");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!cities?.length) return NextResponse.json({ ok: true, updated: 0 });

  let updated = 0;

  for (const city of cities) {
    // You already store name/state on cities table (assumption)
    const cityLabel = `${city.name}, ${city.state}`;

    // 1) Rent market data (ideally by zip; if you only have city, store zip or use a “representative” zip)
    // RentCast market endpoint is zip-based. :contentReference[oaicite:6]{index=6}
    // If your cities table has a primary_zip, use it. Otherwise you can start with manual entry.
    const zip = city.primary_zip;
    if (!zip) continue;

    const market = await rentcastGet(`/markets?zip=${encodeURIComponent(zip)}`);

    // Shape varies; you’ll map fields based on returned payload.
    // Below is “example mapping” – you’ll adjust once you inspect the actual response for your zip.
    const rent1 = market?.rental?.averageRent ?? null;
    const rent2 = market?.rental?.averageRent2BR ?? null;
    const rent3 = market?.rental?.averageRent3BR ?? null;
    const homeVal = market?.sale?.averageValue ?? market?.sale?.medianPrice ?? null;

    if (!rent1 || !homeVal) continue;

    const rent1Band = bandFromPoint(Number(rent1), 0.9, 1.1);
    const rent2Band = rent2 ? bandFromPoint(Number(rent2), 0.9, 1.1) : null;
    const rent3Band = rent3 ? bandFromPoint(Number(rent3), 0.9, 1.1) : null;
    const homeBand = bandFromPoint(Number(homeVal), 0.9, 1.1);

    const asOf = new Date().toISOString().slice(0, 10);

    const payload: any = {
      city_id: city.id,
      as_of: asOf,
      confidence: "medium",

      rent_1br_min: rent1Band.min,
      rent_1br_mid: rent1Band.mid,
      rent_1br_max: rent1Band.max,

      home_value_min: homeBand.min,
      home_value_mid: homeBand.mid,
      home_value_max: homeBand.max
    };

    if (rent2Band) {
      payload.rent_2br_min = rent2Band.min;
      payload.rent_2br_mid = rent2Band.mid;
      payload.rent_2br_max = rent2Band.max;
    }
    if (rent3Band) {
      payload.rent_3br_min = rent3Band.min;
      payload.rent_3br_mid = rent3Band.mid;
      payload.rent_3br_max = rent3Band.max;
    }

    const { error: upErr } = await sb.from("city_metrics_monthly").upsert(payload, {
      onConflict: "city_id,as_of"
    });

    if (!upErr) updated++;
  }

  return NextResponse.json({ ok: true, updated });
}
