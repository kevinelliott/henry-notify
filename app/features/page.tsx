import Link from "next/link";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen" style={{ background: "#0d1117" }}>
      <nav className="border-b sticky top-0 z-50" style={{ borderColor: "#30363d", background: "rgba(13,17,23,0.9)" }}>
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-mono font-bold text-lg" style={{ color: "#3fb950" }}>henry-notify</Link>
          <Link href="/auth/signup" className="text-sm px-3 py-1.5 rounded-md font-semibold" style={{ background: "#3fb950", color: "#0d1117" }}>Get started</Link>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-4" style={{ color: "#e6edf3" }}>Features</h1>
        <p className="mb-12" style={{ color: "#8b949e" }}>Everything you need to keep your users informed.</p>
        <div className="space-y-8">
          {[
            { icon: "🔔", title: "Drop-in bell widget", desc: "Add one script tag. A bell icon with unread badge appears in the corner of your app. Click to open a slide-out panel with your announcements. No framework required — works with React, Vue, Angular, plain HTML, WordPress, anything." },
            { icon: "✍️", title: "Announcement dashboard", desc: "Write announcements with a clean editor. Tag them as feature, fix, or info. Publish immediately or schedule for later. Edit or unpublish at any time." },
            { icon: "📊", title: "Analytics", desc: "Track open rates and read receipts per announcement. See which updates resonate. Know when users are engaging with your changelog." },
            { icon: "🎨", title: "Custom branding (Growth)", desc: "Match your app's exact color scheme. Configure widget position, size, and panel style. Your users won't even know it's henry-notify." },
            { icon: "🔌", title: "REST API v1", desc: "Create and publish announcements via API. Integrate with your CI/CD pipeline to auto-post release notes. Full CRUD." },
            { icon: "🤖", title: "MCP server", desc: "AI agents can create announcements, list projects, and check stats via the built-in MCP endpoint at /api/mcp." },
            { icon: "📧", title: "Email digest (Starter+)", desc: "Optional weekly digest email to your users summarizing new announcements. Increases reach beyond the in-app widget." },
          ].map(f => (
            <div key={f.title} className="flex gap-6 p-6 rounded-xl border" style={{ background: "#161b22", borderColor: "#30363d" }}>
              <div className="text-4xl mt-1 flex-shrink-0">{f.icon}</div>
              <div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "#e6edf3" }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#8b949e" }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/auth/signup" className="px-8 py-3 rounded-lg font-semibold" style={{ background: "#3fb950", color: "#0d1117" }}>
            Get started free →
          </Link>
        </div>
      </div>
    </div>
  );
}
