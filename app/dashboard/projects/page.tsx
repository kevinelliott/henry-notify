export const dynamic = "force-dynamic";
import { createAuthClient, createServiceClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function ProjectsPage() {
  const supabase = await createAuthClient();
  const { data: { user } } = await supabase.auth.getUser();
  const svc = createServiceClient();
  const { data: projects } = await svc.from("projects").select("*").eq("user_id", user!.id).order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <Link href="/dashboard/projects/new" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">+ New Project</Link>
      </div>
      {!projects?.length ? (
        <div className="bg-white rounded-xl border border-dashed border-gray-200 p-10 text-center">
          <p className="text-gray-500 mb-4">No projects yet.</p>
          <Link href="/dashboard/projects/new" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">Create project</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map(p => (
            <Link key={p.id} href={`/dashboard/projects/${p.id}`}
              className="flex items-center justify-between bg-white rounded-xl border border-gray-100 p-4 hover:border-indigo-100 transition-all">
              <div>
                <div className="font-medium text-gray-900">{p.name}</div>
                <div className="text-xs text-gray-400 font-mono mt-0.5">Key: {p.widget_key}</div>
              </div>
              <span className="text-gray-400">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
