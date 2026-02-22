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

  if (!project) return NextResponse.json({ count: 0 });

  const { data: announcements } = await supabase
    .from("announcements")
    .select("id")
    .eq("project_id", project.id)
    .eq("status", "published");

  if (!announcements?.length) return NextResponse.json({ count: 0 });

  const announcementIds = announcements.map((a) => a.id);

  const { data: readRecords } = await supabase
    .from("reads")
    .select("announcement_id")
    .eq("end_user_id", userId)
    .in("announcement_id", announcementIds);

  const readIds = new Set((readRecords || []).map((r) => r.announcement_id));
  const unreadCount = announcementIds.filter((id) => !readIds.has(id)).length;

  return NextResponse.json(
    { count: unreadCount },
    { headers: { "Access-Control-Allow-Origin": "*" } }
  );
}
