import { NextResponse } from "next/server";
import { project } from "@/lib/model/scenarios";
import type { Inputs } from "@/lib/model/types";

export async function POST(req: Request) {
  const body = await req.json();
  const inputs = body.inputs as Inputs;
  const results = project(inputs);
  return NextResponse.json({ results });
}
