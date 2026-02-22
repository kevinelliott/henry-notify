export default function DocsPage() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://henry-notify.vercel.app";
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4"><a href="/" className="text-xl font-bold">🔔 henry-notify</a></nav>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Documentation</h1>
        <p className="text-gray-500 mb-12">Quick start guide and API reference.</p>

        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Start</h2>
        <ol className="space-y-4 mb-12 text-sm text-gray-600">
          <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">1</span><span>Create a project in your dashboard and copy your widget key.</span></li>
          <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">2</span>
            <div>
              <p className="mb-2">Paste the script tag before {`</body>`} in your HTML:</p>
              <code className="block bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs">{`<script src="${appUrl}/embed/YOUR_WIDGET_KEY" data-user-id="USER_ID"></script>`}</code>
            </div>
          </li>
          <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">3</span><span>Write announcements from your dashboard. They appear instantly in the bell.</span></li>
        </ol>

        <h2 className="text-xl font-bold text-gray-900 mb-4">Widget Options</h2>
        <div className="bg-gray-50 rounded-xl p-4 font-mono text-sm mb-12">
          <p className="text-gray-500 mb-2">{`<!-- All options -->`}</p>
          <p>{`<script`}</p>
          <p className="ml-4">{`src="${appUrl}/embed/YOUR_KEY"`}</p>
          <p className="ml-4">{`data-user-id="user_123"       <!-- your user's ID -->`}</p>
          <p className="ml-4">{`data-color="#6366f1"           <!-- badge color -->`}</p>
          <p className="ml-4">{`data-position="bottom-right"  <!-- or bottom-left, top-right, top-left -->`}</p>
          <p>{`></script>`}</p>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-4">REST API</h2>
        <div className="space-y-3 mb-12">
          {[
            { method: "GET", path: "/api/v1/projects", desc: "List all your projects" },
            { method: "POST", path: "/api/v1/projects", desc: "Create a project { name }" },
            { method: "GET", path: "/api/v1/projects/:id/announcements", desc: "List announcements" },
            { method: "POST", path: "/api/v1/projects/:id/announcements", desc: "Create announcement" },
            { method: "PATCH", path: "/api/v1/announcements/:id", desc: "Update announcement" },
            { method: "DELETE", path: "/api/v1/announcements/:id", desc: "Delete announcement" },
          ].map(r => (
            <div key={r.path} className="flex items-center gap-3 text-sm">
              <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs ${r.method === "GET" ? "bg-blue-100 text-blue-700" : r.method === "POST" ? "bg-green-100 text-green-700" : r.method === "PATCH" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>{r.method}</span>
              <code className="font-mono text-gray-700">{r.path}</code>
              <span className="text-gray-400">— {r.desc}</span>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-4">MCP Endpoint</h2>
        <p className="text-sm text-gray-500 mb-3">Connect your AI agents at <code className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">{appUrl}/api/mcp</code></p>
        <p className="text-sm text-gray-500">Available tools: <code className="bg-gray-100 px-1 rounded font-mono">list_projects</code>, <code className="bg-gray-100 px-1 rounded font-mono">list_announcements</code>, <code className="bg-gray-100 px-1 rounded font-mono">create_announcement</code>, <code className="bg-gray-100 px-1 rounded font-mono">get_stats</code></p>
      </div>
    </div>
  );
}
