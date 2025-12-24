import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/db/supabaseServer";

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const sb = supabaseServer();

  const { data: city, error: e1 } = await sb
    .from("cities")
    .select("id,slug,name,state")
    .eq("slug", params.slug)
    .single();

  if (e1 || !city) return NextResponse.json({ error: "City not found" }, { status: 404 });

  const { data: metric } = await sb
    .from("city_metrics_monthly")
    .select("*")
    .eq("city_id", city.id)
    .order("as_of", { ascending: false })
    .limit(1)
    .single();

  const { data: rate } = await sb
    .from("rate_anchors")
    .select("*")
    .order("as_of", { ascending: false })
    .limit(1)
    .single();

  return NextResponse.json({ city, metric: metric ?? null, rate: rate ?? null });
}
