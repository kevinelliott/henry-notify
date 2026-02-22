import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen" style={{ background: "#0d1117" }}>
      <nav className="border-b sticky top-0 z-50" style={{ borderColor: "#30363d", background: "rgba(13,17,23,0.9)" }}>
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-mono font-bold text-lg" style={{ color: "#3fb950" }}>henry-notify</Link>
          <Link href="/auth/signup" className="text-sm px-3 py-1.5 rounded-md font-semibold" style={{ background: "#3fb950", color: "#0d1117" }}>Get started</Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-2" style={{ color: "#e6edf3" }}>Documentation</h1>
        <p className="mb-12" style={{ color: "#8b949e" }}>Get up and running in under 2 minutes.</p>

        {/* Quick Start */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#e6edf3" }}>Quick Start</h2>
          <p className="text-sm mb-4" style={{ color: "#8b949e" }}>1. Sign up and create a project. Copy your Project ID from the dashboard.</p>
          <p className="text-sm mb-4" style={{ color: "#8b949e" }}>2. Add this script tag before <code style={{ color: "#3fb950" }}>&lt;/body&gt;</code> in your HTML:</p>
          <div className="rounded-xl border overflow-hidden" style={{ background: "#161b22", borderColor: "#30363d" }}>
            <div className="flex items-center gap-2 px-4 py-2 border-b" style={{ borderColor: "#30363d" }}>
              <span className="text-xs" style={{ color: "#8b949e" }}>HTML</span>
            </div>
            <pre className="p-4 text-sm overflow-x-auto" style={{ color: "#e6edf3" }}>{`<script
  src="https://henry-notify.vercel.app/widget.js"
  data-project="YOUR_PROJECT_ID"
></script>`}</pre>
          </div>
          <p className="text-sm mt-4" style={{ color: "#3fb950" }}>✓ That&apos;s it. A bell icon appears in the bottom-right of your page.</p>
        </section>

        {/* REST API */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#e6edf3" }}>REST API v1</h2>

          <h3 className="font-semibold mb-2" style={{ color: "#58a6ff" }}>GET /api/v1/announcements</h3>
          <p className="text-sm mb-3" style={{ color: "#8b949e" }}>Returns published announcements for a project.</p>
          <div className="rounded-xl border overflow-hidden mb-6" style={{ background: "#161b22", borderColor: "#30363d" }}>
            <pre className="p-4 text-sm overflow-x-auto" style={{ color: "#e6edf3" }}>{`GET /api/v1/announcements?project_id=YOUR_ID

Response:
{
  "announcements": [
    {
      "id": "abc123",
      "title": "New feature: Dark mode",
      "body": "We shipped dark mode today...",
      "tag": "feature",
      "published_at": "2026-02-22T10:00:00Z"
    }
  ]
}`}</pre>
          </div>

          <h3 className="font-semibold mb-2" style={{ color: "#58a6ff" }}>POST /api/v1/announcements</h3>
          <p className="text-sm mb-3" style={{ color: "#8b949e" }}>Create a new announcement. Requires <code style={{ color: "#3fb950" }}>Authorization: Bearer API_KEY</code> header.</p>
          <div className="rounded-xl border overflow-hidden" style={{ background: "#161b22", borderColor: "#30363d" }}>
            <pre className="p-4 text-sm overflow-x-auto" style={{ color: "#e6edf3" }}>{`POST /api/v1/announcements
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json

{
  "project_id": "YOUR_PROJECT_ID",
  "title": "New feature: Dark mode",
  "body": "We shipped dark mode today...",
  "tag": "feature"  // "feature" | "fix" | "info"
}`}</pre>
          </div>
        </section>

        {/* MCP */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#e6edf3" }}>MCP Server</h2>
          <p className="text-sm mb-4" style={{ color: "#8b949e" }}>Available at <code style={{ color: "#3fb950" }}>POST /api/mcp</code>. Tools:</p>
          <ul className="space-y-2 text-sm" style={{ color: "#8b949e" }}>
            <li><code style={{ color: "#58a6ff" }}>list_announcements</code> — list published announcements for a project</li>
            <li><code style={{ color: "#58a6ff" }}>create_announcement</code> — create and publish a new announcement</li>
            <li><code style={{ color: "#58a6ff" }}>list_projects</code> — list all your projects</li>
            <li><code style={{ color: "#58a6ff" }}>get_stats</code> — get open rates and read counts</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
