export const dynamic = "force-dynamic";
import { createAuthClient, createServiceClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createAuthClient();
  const { data: { user } } = await supabase.auth.getUser();
  const svc = createServiceClient();

  const { data: projects } = await svc.from("projects").select("id, name, widget_key, created_at").eq("user_id", user!.id).order("created_at", { ascending: false });
  const projectIds = (projects || []).map(p => p.id);

  let totalAnnouncements = 0, totalReads = 0;
  if (projectIds.length) {
    const { count: ac } = await svc.from("announcements").select("*", { count: "exact", head: true }).eq("status", "published").in("project_id", projectIds);
    const { count: rc } = await svc.from("reads").select("*", { count: "exact", head: true }).in("project_id", projectIds);
    totalAnnouncements = ac || 0;
    totalReads = rc || 0;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
        <Link href="/dashboard/projects/new" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">+ New Project</Link>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Projects", value: projects?.length || 0 },
          { label: "Published Announcements", value: totalAnnouncements },
          { label: "Total Views", value: totalReads },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Projects</h2>
        {!projects?.length ? (
          <div className="bg-white rounded-xl border border-dashed border-gray-200 p-10 text-center">
            <div className="text-3xl mb-3">🔔</div>
            <p className="text-gray-500 mb-4">No projects yet. Create one to get your embed code.</p>
            <Link href="/dashboard/projects/new" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">Create project</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map(p => (
              <Link key={p.id} href={`/dashboard/projects/${p.id}`}
                className="flex items-center justify-between bg-white rounded-xl border border-gray-100 p-4 hover:border-indigo-100 hover:shadow-sm transition-all">
                <div>
                  <div className="font-medium text-gray-900">{p.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5 font-mono">{p.widget_key}</div>
                </div>
                <span className="text-gray-400 text-sm">→</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
