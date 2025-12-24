import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/db/supabaseServer";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  if (!q) return NextResponse.json({ results: [] });

  const sb = supabaseServer();
  const { data, error } = await sb
    .from("cities")
    .select("slug,name,state")
    .ilike("name", `%${q}%`)
    .limit(10);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ results: data ?? [] });
}
