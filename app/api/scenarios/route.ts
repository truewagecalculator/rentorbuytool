import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/db/supabaseServer";
import { project } from "@/lib/model/scenarios";

export async function POST(req: Request) {
  const sb = supabaseServer();
  const body = await req.json();

  const citySlug: string | undefined = body.citySlug;
  const title: string | undefined = body.title;
  const inputs = body.inputs;
  const isPublic: boolean = !!body.isPublic;

  if (!inputs) {
    return NextResponse.json({ error: "Missing inputs" }, { status: 400 });
  }

  const { data: city } = citySlug
    ? await sb.from("cities").select("id").eq("slug", citySlug).single()
    : { data: null as any };

  const results = project(inputs);

  const { data, error } = await sb
    .from("scenarios")
    .insert({
      city_id: city?.id ?? null,
      title: title ?? null,
      inputs,
      results,
      is_public: isPublic
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ id: data.id });
}
