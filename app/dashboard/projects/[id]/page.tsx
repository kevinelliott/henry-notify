export const dynamic = "force-dynamic";
import { createAuthClient, createServiceClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createAuthClient();
  const { data: { user } } = await supabase.auth.getUser();
  const svc = createServiceClient();

  const { data: project } = await svc.from("projects").select("*").eq("id", id).eq("user_id", user!.id).single();
  if (!project) redirect("/dashboard/projects");

  const { data: announcements } = await svc.from("announcements").select("*").eq("project_id", id).order("created_at", { ascending: false });
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://henry-notify.vercel.app";
  const embedCode = `<script src="${appUrl}/embed/${project.widget_key}" data-user-id="USER_ID"></script>`;

  const categoryColors: Record<string, string> = {
    "new-feature": "bg-blue-100 text-blue-700",
    "bug-fix": "bg-red-100 text-red-700",
    "maintenance": "bg-amber-100 text-amber-700",
    "update": "bg-gray-100 text-gray-700",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <p className="text-sm text-gray-400 mt-0.5">Widget key: <span className="font-mono">{project.widget_key}</span></p>
        </div>
        <Link href={`/dashboard/projects/${id}/announcements/new`}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
          + New Announcement
        </Link>
      </div>

      <div className="bg-gray-900 rounded-xl p-4 mb-6">
        <p className="text-xs text-gray-400 mb-2">Embed code — paste before {"</body>"}</p>
        <code className="text-green-400 text-xs break-all font-mono">{embedCode}</code>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Announcements ({announcements?.length || 0})</h2>
        {!announcements?.length ? (
          <div className="bg-white rounded-xl border border-dashed border-gray-200 p-8 text-center">
            <p className="text-gray-500 mb-3">No announcements yet.</p>
            <Link href={`/dashboard/projects/${id}/announcements/new`} className="text-indigo-600 text-sm hover:underline">Create your first announcement →</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {announcements.map(a => (
              <div key={a.id} className="bg-white rounded-xl border border-gray-100 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[a.category] || "bg-gray-100 text-gray-700"}`}>{a.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${a.status === "published" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{a.status}</span>
                    </div>
                    <p className="font-medium text-gray-900">{a.title}</p>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{a.body}</p>
                  </div>
                  <span className="text-xs text-gray-400 ml-4 whitespace-nowrap">{new Date(a.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
