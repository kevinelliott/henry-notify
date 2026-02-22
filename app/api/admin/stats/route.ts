import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const key = process.env.ADMIN_API_KEY;
  if (key && req.headers.get("x-admin-key") !== key) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const svc = createServiceClient();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [{ count: users }, { count: projects }, { count: todayReads }] = await Promise.all([
    svc.from("projects").select("user_id", { count: "exact", head: true }),
    svc.from("projects").select("*", { count: "exact", head: true }),
    svc.from("reads").select("*", { count: "exact", head: true }).gte("read_at", today.toISOString()),
  ]);
  return NextResponse.json({ users, projects, reads_today: todayReads });
}
