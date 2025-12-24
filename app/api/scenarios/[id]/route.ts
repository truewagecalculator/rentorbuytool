import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/db/supabaseServer";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const sb = supabaseServer();

  const { data, error } = await sb
    .from("scenarios")
    .select("id,title,inputs,results,is_public,created_at")
    .eq("id", params.id)
    .single();

  if (error || !data) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!data.is_public) return NextResponse.json({ error: "Not public" }, { status: 403 });

  return NextResponse.json({ scenario: data });
}
