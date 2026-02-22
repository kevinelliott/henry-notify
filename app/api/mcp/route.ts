import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const TOOLS = [
  { name: "list_projects", description: "List all projects", inputSchema: { type: "object", properties: { user_id: { type: "string" } } } },
  { name: "list_announcements", description: "List announcements for a project", inputSchema: { type: "object", properties: { project_id: { type: "string" } }, required: ["project_id"] } },
  { name: "create_announcement", description: "Create a new announcement", inputSchema: { type: "object", properties: { project_id: { type: "string" }, title: { type: "string" }, body: { type: "string" }, category: { type: "string" }, status: { type: "string" } }, required: ["project_id", "title", "body"] } },
  { name: "get_stats", description: "Get widget stats", inputSchema: { type: "object", properties: { project_id: { type: "string" } }, required: ["project_id"] } },
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const svc = createServiceClient();

  if (body.method === "initialize") {
    return NextResponse.json({ protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "henry-notify", version: "1.0.0" } });
  }
  if (body.method === "tools/list") {
    return NextResponse.json({ tools: TOOLS });
  }
  if (body.method === "tools/call") {
    const { name, arguments: args } = body.params;
    let result: unknown;
    if (name === "list_projects") {
      const { data } = await svc.from("projects").select("id, name, widget_key");
      result = data;
    } else if (name === "list_announcements") {
      const { data } = await svc.from("announcements").select("*").eq("project_id", args.project_id).order("created_at", { ascending: false });
      result = data;
    } else if (name === "create_announcement") {
      const { data } = await svc.from("announcements").insert({ ...args, published_at: args.status === "published" ? new Date().toISOString() : null }).select().single();
      result = data;
    } else if (name === "get_stats") {
      const { count: reads } = await svc.from("reads").select("*", { count: "exact", head: true }).eq("project_id", args.project_id);
      const { count: announcements } = await svc.from("announcements").select("*", { count: "exact", head: true }).eq("project_id", args.project_id).eq("status", "published");
      result = { reads, announcements };
    }
    return NextResponse.json({ content: [{ type: "text", text: JSON.stringify(result, null, 2) }] });
  }
  return NextResponse.json({ error: "Unknown method" }, { status: 400 });
}
