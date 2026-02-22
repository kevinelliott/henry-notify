import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/client";

export const dynamic = "force-dynamic";

function isAdmin(req: NextRequest) {
  const auth = req.headers.get("authorization");
  return auth === `Bearer ${process.env.ADMIN_SECRET || "admin-secret-2026"}`;
}

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { searchParams } = new URL(req.url);
  const resource = searchParams.get("resource") || "projects";
  const supabase = createServiceClient();

  if (resource === "projects") {
    const { data } = await supabase.from("projects").select("*, announcements(count)").order("created_at", { ascending: false }).limit(100);
    return NextResponse.json({ projects: data || [] });
  }

  if (resource === "announcements") {
    const { data } = await supabase.from("announcements").select("*").order("created_at", { ascending: false }).limit(100);
    return NextResponse.json({ announcements: data || [] });
  }

  return NextResponse.json({ error: "Unknown resource" }, { status: 400 });
}
