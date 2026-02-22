"use client";

import Link from "next/link";
import { useState } from "react";

interface Project {
  id: string;
  name: string;
  created_at: string;
  announcements?: { count: number }[];
}

export default function DashboardClient({ initialProjects }: { initialProjects: Project[] }) {
  const [projects] = useState<Project[]>(initialProjects);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [creating, setCreating] = useState(false);

  async function createProject(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    const res = await fetch("/api/v1/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newProjectName }),
    });
    setCreating(false);
    if (res.ok) window.location.reload();
  }

  return (
    <div className="min-h-screen" style={{ background: "#0d1117" }}>
      <nav className="border-b sticky top-0 z-50" style={{ borderColor: "#30363d", background: "rgba(13,17,23,0.9)" }}>
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-mono font-bold text-lg" style={{ color: "#3fb950" }}>henry-notify</Link>
          <Link href="/auth/login" className="text-sm" style={{ color: "#8b949e" }}>Log out</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#e6edf3" }}>Dashboard</h1>
            <p className="text-sm mt-1" style={{ color: "#8b949e" }}>Manage your notification projects</p>
          </div>
          <button
            onClick={() => setShowNewProject(true)}
            className="px-4 py-2 rounded-md text-sm font-semibold"
            style={{ background: "#3fb950", color: "#0d1117" }}
          >
            + New project
          </button>
        </div>

        {showNewProject && (
          <div className="mb-6 p-6 rounded-xl border" style={{ background: "#161b22", borderColor: "#30363d" }}>
            <h3 className="font-semibold mb-4" style={{ color: "#e6edf3" }}>Create project</h3>
            <form onSubmit={createProject} className="flex gap-3">
              <input
                type="text" placeholder="My App" value={newProjectName}
                onChange={e => setNewProjectName(e.target.value)} required
                className="flex-1 px-3 py-2 rounded-md text-sm border focus:outline-none"
                style={{ background: "#0d1117", borderColor: "#30363d", color: "#e6edf3" }}
              />
              <button type="submit" disabled={creating}
                className="px-4 py-2 rounded-md text-sm font-semibold"
                style={{ background: "#3fb950", color: "#0d1117" }}>
                {creating ? "Creating..." : "Create"}
              </button>
              <button type="button" onClick={() => setShowNewProject(false)}
                className="px-4 py-2 rounded-md text-sm border"
                style={{ borderColor: "#30363d", color: "#8b949e" }}>
                Cancel
              </button>
            </form>
          </div>
        )}

        {projects.length === 0 ? (
          <div className="text-center py-20 rounded-xl border" style={{ background: "#161b22", borderColor: "#30363d" }}>
            <div className="text-5xl mb-4">🔔</div>
            <h2 className="text-lg font-semibold mb-2" style={{ color: "#e6edf3" }}>No projects yet</h2>
            <p className="text-sm mb-6" style={{ color: "#8b949e" }}>Create your first project to get your embed snippet.</p>
            <button onClick={() => setShowNewProject(true)}
              className="px-6 py-2 rounded-md text-sm font-semibold"
              style={{ background: "#3fb950", color: "#0d1117" }}>
              Create project
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map(p => (
              <div key={p.id} className="rounded-xl border p-6" style={{ background: "#161b22", borderColor: "#30363d" }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold" style={{ color: "#e6edf3" }}>{p.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "#0d1117", color: "#8b949e" }}>
                    {p.announcements?.[0]?.count ?? 0} posts
                  </span>
                </div>
                <div className="font-mono text-xs p-3 rounded-md mb-4" style={{ background: "#0d1117", color: "#8b949e" }}>
                  project_id: {p.id}
                </div>
                <div className="font-mono text-xs p-3 rounded-md mb-4" style={{ background: "#0d1117", color: "#3fb950" }}>
                  {`<script src="https://henry-notify.vercel.app/widget.js"\n  data-project="${p.id}"></script>`}
                </div>
                <div className="flex gap-2">
                  <Link href={`/dashboard/${p.id}`}
                    className="text-xs px-3 py-1.5 rounded-md border"
                    style={{ borderColor: "#30363d", color: "#58a6ff" }}>
                    Announcements →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
