import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: "#0d1117" }}>
      {/* Nav */}
      <nav className="border-b sticky top-0 z-50 backdrop-blur-sm" style={{ borderColor: "#30363d", background: "rgba(13,17,23,0.9)" }}>
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-mono font-bold text-lg" style={{ color: "#3fb950" }}>
            henry-notify
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/features" className="text-sm hidden md:block" style={{ color: "#8b949e" }}>Features</Link>
            <Link href="/pricing" className="text-sm hidden md:block" style={{ color: "#8b949e" }}>Pricing</Link>
            <Link href="/docs" className="text-sm hidden md:block" style={{ color: "#8b949e" }}>Docs</Link>
            <Link href="/auth/login" className="text-sm" style={{ color: "#8b949e" }}>Log in</Link>
            <Link href="/auth/signup" className="text-sm px-3 py-1.5 rounded-md font-semibold" style={{ background: "#3fb950", color: "#0d1117" }}>
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs mb-6 border" style={{ borderColor: "#30363d", background: "#161b22", color: "#8b949e" }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#3fb950" }}></span>
          Headway charges $29/mo · We charge $9/mo
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6" style={{ color: "#e6edf3" }}>
          Add a{" "}
          <span style={{ color: "#3fb950" }}>notification bell</span>
          <br />to any web app
        </h1>
        <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: "#8b949e" }}>
          Drop one script tag into your HTML. Users get a 🔔 bell icon with unread count,
          click to see your latest announcements, changelogs, and updates.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link href="/auth/signup" className="px-8 py-3 rounded-lg font-semibold text-base" style={{ background: "#3fb950", color: "#0d1117" }}>
            Start free — no card needed
          </Link>
          <Link href="/docs" className="px-8 py-3 rounded-lg border text-base" style={{ borderColor: "#30363d", color: "#8b949e" }}>
            View docs →
          </Link>
        </div>

        {/* Code snippet preview */}
        <div className="max-w-2xl mx-auto rounded-xl overflow-hidden border" style={{ borderColor: "#30363d", background: "#161b22" }}>
          <div className="flex items-center gap-2 px-4 py-2 border-b" style={{ borderColor: "#30363d" }}>
            <div className="w-3 h-3 rounded-full" style={{ background: "#f85149", opacity: 0.7 }}></div>
            <div className="w-3 h-3 rounded-full" style={{ background: "#d29922", opacity: 0.7 }}></div>
            <div className="w-3 h-3 rounded-full" style={{ background: "#3fb950", opacity: 0.7 }}></div>
            <span className="ml-3 text-xs" style={{ color: "#8b949e" }}>index.html</span>
          </div>
          <div className="p-6 text-left font-mono text-sm">
            <div style={{ color: "#8b949e" }}>&lt;!-- Add before &lt;/body&gt; --&gt;</div>
            <div className="mt-2">
              <span style={{ color: "#f85149" }}>&lt;script</span>
              <span style={{ color: "#58a6ff" }}> src</span>
              <span style={{ color: "#e6edf3" }}>=</span>
              <span style={{ color: "#3fb950" }}>&quot;https://henry-notify.vercel.app/widget.js&quot;</span>
            </div>
            <div className="ml-4">
              <span style={{ color: "#58a6ff" }}>data-project</span>
              <span style={{ color: "#e6edf3" }}>=</span>
              <span style={{ color: "#3fb950" }}>&quot;YOUR_PROJECT_ID&quot;</span>
            </div>
            <div>
              <span style={{ color: "#f85149" }}>&gt;&lt;/script&gt;</span>
            </div>
            <div className="mt-3 pt-3 border-t" style={{ borderColor: "#30363d", color: "#3fb950" }}>
              ✓ Bell icon appears bottom-right. Done.
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12" style={{ color: "#e6edf3" }}>Everything in one widget</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "🔔", title: "Drop-in bell widget", desc: "One script tag. Bell icon with unread badge. Works on any site — React, Vue, plain HTML, WordPress, anything." },
            { icon: "📋", title: "Announcement dashboard", desc: "Write and publish announcements with rich text. Schedule, tag (feature/fix/info), and target by user segment." },
            { icon: "📊", title: "Read receipts & analytics", desc: "See who read what. Track open rates per announcement. Know which updates resonate with your users." },
            { icon: "🎨", title: "Custom branding", desc: "Match your app's colors. Custom position, widget size, and notification panel style on Growth plan." },
            { icon: "🔌", title: "REST API + MCP", desc: "Publish announcements via API. Built-in MCP server for AI agent integration at /api/mcp." },
            { icon: "⚡", title: "Instant delivery", desc: "New announcements appear immediately. No polling delay. Badge count updates in real-time." },
          ].map(f => (
            <div key={f.title} className="rounded-xl p-6 border" style={{ background: "#161b22", borderColor: "#30363d" }}>
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-2" style={{ color: "#e6edf3" }}>{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#8b949e" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing preview */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4" style={{ color: "#e6edf3" }}>Simple pricing</h2>
        <p className="mb-10" style={{ color: "#8b949e" }}>Free forever for small projects. Upgrade when you grow.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Free", price: "$0", features: ["1 project", "30-day history", "Unlimited announcements", "Widget included"] },
            { name: "Starter", price: "$9/mo", features: ["5 projects", "Unlimited history", "Analytics", "Email digest"], popular: true },
            { name: "Growth", price: "$29/mo", features: ["Unlimited projects", "Custom branding", "API access", "Priority support"] },
          ].map(p => (
            <div key={p.name} className="rounded-xl p-6 border text-left" style={{ background: "#161b22", borderColor: p.popular ? "#3fb950" : "#30363d" }}>
              {p.popular && <div className="text-xs font-bold mb-3 px-2 py-0.5 rounded-full inline-block" style={{ background: "#3fb950", color: "#0d1117" }}>Popular</div>}
              <div className="text-sm mb-1" style={{ color: "#8b949e" }}>{p.name}</div>
              <div className="text-3xl font-bold mb-4" style={{ color: "#e6edf3" }}>{p.price}</div>
              <ul className="space-y-1.5">
                {p.features.map(f => <li key={f} className="text-sm" style={{ color: "#8b949e" }}>✓ {f}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/pricing" className="inline-block mt-8 text-sm" style={{ color: "#3fb950" }}>Compare all plans →</Link>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20" style={{ borderColor: "#30363d" }}>
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-mono font-bold" style={{ color: "#3fb950" }}>henry-notify</span>
          <p className="text-xs" style={{ color: "#8b949e" }}>© 2026 henry-notify. Built for developers.</p>
          <div className="flex gap-6 text-sm" style={{ color: "#8b949e" }}>
            <Link href="/features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/docs">Docs</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
