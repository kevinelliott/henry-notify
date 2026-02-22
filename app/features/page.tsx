import Link from "next/link";
export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4"><Link href="/" className="text-xl font-bold">🔔 henry-notify</Link></nav>
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">Everything you need</h1>
        <p className="text-center text-gray-500 mb-16">Drop it in. Leave it running. That&apos;s the philosophy.</p>
        <div className="grid grid-cols-2 gap-6">
          {[
            { icon: "🔔", title: "Bell widget", desc: "Floating bell icon injected into any page. Unread badge updates in real-time. Fully customizable position and color." },
            { icon: "📝", title: "Announcement editor", desc: "Write announcements with categories (New Feature, Bug Fix, Update, Maintenance). Publish instantly or save as draft." },
            { icon: "👁️", title: "Per-user tracking", desc: "Track reads per end-user via their user ID. Know exactly who has and hasn't seen each announcement." },
            { icon: "🎨", title: "Custom branding", desc: "Match your app's colors. Choose badge position. Remove henry-notify branding on paid plans." },
            { icon: "🔌", title: "REST API", desc: "Full REST API to manage projects and announcements programmatically. Bearer token authentication." },
            { icon: "🤖", title: "MCP endpoint", desc: "5 MCP tools for AI agents: list_projects, list_announcements, create_announcement, get_stats, and more." },
          ].map(f => (
            <div key={f.title} className="bg-gray-50 rounded-2xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
