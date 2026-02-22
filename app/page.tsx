import Link from "next/link";

export default function HomePage() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://henry-notify.vercel.app";
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-xl font-bold">🔔 henry-notify</div>
        <div className="flex items-center gap-4">
          <Link href="/features" className="text-sm text-gray-600 hover:text-gray-900">Features</Link>
          <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</Link>
          <Link href="/docs" className="text-sm text-gray-600 hover:text-gray-900">Docs</Link>
          <Link href="/auth/login" className="text-sm px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">Sign in</Link>
          <Link href="/auth/signup" className="text-sm px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Get started free</Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-8">
          🆕 New: MCP endpoint for AI agent integration
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          In-app notifications<br/>your users will actually see
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          Add one script tag. Your users get a notification bell with your latest announcements.
          No SDK. No 47-step setup. Works with any web app.
        </p>
        <div className="flex items-center justify-center gap-4 mb-16">
          <Link href="/auth/signup" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 text-lg">
            Start free →
          </Link>
          <Link href="/docs" className="px-6 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 text-lg">
            See the docs
          </Link>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 text-left max-w-2xl mx-auto mb-16">
          <p className="text-gray-400 text-sm mb-3">Paste before {`</body>`} — that&apos;s it</p>
          <code className="text-green-400 font-mono text-sm">{`<script src="${appUrl}/embed/YOUR_WIDGET_KEY" data-user-id="USER_ID"></script>`}</code>
        </div>

        <div className="grid grid-cols-3 gap-6 text-left">
          {[
            { icon: "⚡", title: "One line of code", desc: "Drop a script tag. Bell appears instantly. No configuration required." },
            { icon: "📊", title: "Track what's read", desc: "Know exactly which users have seen each announcement. Per-user unread counts." },
            { icon: "🤖", title: "AI-ready MCP", desc: "5 MCP tools so your AI agents can create and manage announcements programmatically." },
          ].map(f => (
            <div key={f.title} className="bg-gray-50 rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-400">
        © 2026 henry-notify · <Link href="/pricing" className="hover:text-gray-600">Pricing</Link> · <Link href="/docs" className="hover:text-gray-600">Docs</Link>
      </footer>
    </div>
  );
}
