import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/client";

export const dynamic = "force-dynamic";

const TOOLS = [
  {
    name: "list_announcements",
    description: "List published announcements for a project",
    inputSchema: {
      type: "object",
      properties: { project_id: { type: "string", description: "Project ID" } },
      required: ["project_id"],
    },
  },
  {
    name: "create_announcement",
    description: "Create and publish a new announcement",
    inputSchema: {
      type: "object",
      properties: {
        project_id: { type: "string" },
        title: { type: "string" },
        body: { type: "string" },
        tag: { type: "string", enum: ["feature", "fix", "info"], default: "info" },
      },
      required: ["project_id", "title", "body"],
    },
  },
  {
    name: "list_projects",
    description: "List all projects",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_stats",
    description: "Get announcement stats for a project",
    inputSchema: {
      type: "object",
      properties: { project_id: { type: "string" } },
      required: ["project_id"],
    },
  },
];

export async function POST(req: NextRequest) {
  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const { method, params } = body;
  const supabase = createServiceClient();

  // MCP handshake
  if (method === "initialize") {
    return NextResponse.json({ protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "henry-notify", version: "1.0.0" } });
  }

  if (method === "tools/list") {
    return NextResponse.json({ tools: TOOLS });
  }

  if (method === "tools/call") {
    const { name, arguments: args } = params || {};
    try {
      if (name === "list_announcements") {
        const { data } = await supabase.from("announcements").select("*").eq("project_id", args.project_id).eq("published", true).order("published_at", { ascending: false }).limit(20);
        return NextResponse.json({ content: [{ type: "text", text: JSON.stringify(data || []) }] });
      }
      if (name === "create_announcement") {
        const { data } = await supabase.from("announcements").insert({ ...args, published: true, published_at: new Date().toISOString() }).select().single();
        return NextResponse.json({ content: [{ type: "text", text: JSON.stringify(data) }] });
      }
      if (name === "list_projects") {
        const { data } = await supabase.from("projects").select("id, name, created_at").order("created_at", { ascending: false });
        return NextResponse.json({ content: [{ type: "text", text: JSON.stringify(data || []) }] });
      }
      if (name === "get_stats") {
        const { count } = await supabase.from("announcements").select("*", { count: "exact", head: true }).eq("project_id", args.project_id);
        return NextResponse.json({ content: [{ type: "text", text: JSON.stringify({ total: count || 0 }) }] });
      }
      return NextResponse.json({ error: "Unknown tool" }, { status: 400 });
    } catch (e) {
      return NextResponse.json({ error: String(e) }, { status: 500 });
    }
  }

  return NextResponse.json({ error: "Unknown method" }, { status: 400 });
}
