import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return new NextResponse(null, {
    headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" },
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  const { userId, announcementIds } = await request.json();

  if (!userId || !announcementIds?.length) {
    return NextResponse.json({ ok: false }, { headers: { "Access-Control-Allow-Origin": "*" } });
  }

  const supabase = createServiceClient();

  const { data: project } = await supabase
    .from("projects")
    .select("id")
    .eq("widget_key", key)
    .single();

  if (!project) {
    return NextResponse.json({ ok: false }, { headers: { "Access-Control-Allow-Origin": "*" } });
  }

  const rows = announcementIds.map((id: string) => ({
    project_id: project.id,
    announcement_id: id,
    end_user_id: userId,
  }));

  await supabase.from("reads").upsert(rows, { onConflict: "announcement_id,end_user_id" });

  return NextResponse.json(
    { ok: true },
    { headers: { "Access-Control-Allow-Origin": "*" } }
  );
}
