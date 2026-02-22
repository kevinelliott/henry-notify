import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  const userId = request.nextUrl.searchParams.get("userId") || "anonymous";

  const supabase = createServiceClient();

  const { data: project } = await supabase
    .from("projects")
    .select("id")
    .eq("widget_key", key)
    .single();

  if (!project) {
    return NextResponse.json(
      { announcements: [] },
      { headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  const { data: announcements } = await supabase
    .from("announcements")
    .select("*")
    .eq("project_id", project.id)
    .eq("status", "published")
    .order("pin_to_top", { ascending: false })
    .order("published_at", { ascending: false })
    .limit(20);

  if (!announcements?.length) {
    return NextResponse.json(
      { announcements: [] },
      { headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  const ids = announcements.map((a) => a.id);
  const { data: reads } = await supabase
    .from("reads")
    .select("announcement_id")
    .eq("end_user_id", userId)
    .in("announcement_id", ids);

  const readSet = new Set((reads || []).map((r) => r.announcement_id));

  const result = announcements.map((a) => ({
    ...a,
    isRead: readSet.has(a.id),
  }));

  return NextResponse.json(
    { announcements: result },
    { headers: { "Access-Control-Allow-Origin": "*" } }
  );
}
