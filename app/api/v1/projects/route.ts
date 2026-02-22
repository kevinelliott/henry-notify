import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = createServiceClient();
  const { data } = await supabase.from("projects").select("id, name, created_at").order("created_at", { ascending: false });
  return NextResponse.json({ projects: data || [] });
}

export async function POST(req: NextRequest) {
  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const { name } = body;
  if (!name) return NextResponse.json({ error: "name required" }, { status: 400 });

  const supabase = createServiceClient();
  const { data, error } = await supabase.from("projects").insert({ name }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ project: data }, { status: 201 });
}
