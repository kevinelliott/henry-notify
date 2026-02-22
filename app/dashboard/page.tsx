export const dynamic = "force-dynamic";

import { createServiceClient } from "@/lib/supabase/client";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const supabase = createServiceClient();

  // Fetch projects (placeholder data if no auth)
  const { data: projects } = await supabase
    .from("projects")
    .select("*, announcements(count)")
    .order("created_at", { ascending: false })
    .limit(20);

  return <DashboardClient initialProjects={projects || []} />;
}
