import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

function checkAuth(req: NextRequest) {
  const key = process.env.ADMIN_API_KEY;
  if (!key) return true;
  return req.headers.get("x-admin-key") === key;
}

export async function GET(req: NextRequest) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const svc = createServiceClient();
  const [{ count: users }, { count: projects }, { count: announcements }, { count: reads }] = await Promise.all([
    svc.from("projects").select("user_id", { count: "exact", head: true }),
    svc.from("projects").select("*", { count: "exact", head: true }),
    svc.from("announcements").select("*", { count: "exact", head: true }).eq("status", "published"),
    svc.from("reads").select("*", { count: "exact", head: true }),
  ]);
  const { data: subs } = await svc.from("subscriptions").select("plan").eq("status", "active");
  const planPrices: Record<string, number> = { starter: 9, growth: 29 };
  const mrr = (subs || []).reduce((sum: number, s: { plan: string }) => sum + (planPrices[s.plan] || 0), 0);
  return NextResponse.json({ users, projects, announcements_published: announcements, total_reads: reads, mrr, demo: !process.env.ADMIN_API_KEY });
}
