import Link from "next/link";

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      features: [
        "1 project",
        "Unlimited announcements",
        "30-day announcement history",
        "Bell widget included",
        "Read receipts",
        "Community support",
      ],
      cta: "Get started",
      href: "/auth/signup",
      popular: false,
    },
    {
      name: "Starter",
      price: "$9",
      period: "/mo",
      features: [
        "5 projects",
        "Unlimited announcement history",
        "Analytics & open rates",
        "Email digest for users",
        "Custom widget position",
        "Email support",
      ],
      cta: "Start Starter",
      href: "/auth/signup?plan=starter",
      popular: true,
    },
    {
      name: "Growth",
      price: "$29",
      period: "/mo",
      features: [
        "Unlimited projects",
        "Custom branding & colors",
        "REST API access",
        "MCP server",
        "Webhook notifications",
        "Priority support",
      ],
      cta: "Start Growth",
      href: "/auth/signup?plan=growth",
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0d1117" }}>
      <nav className="border-b sticky top-0 z-50" style={{ borderColor: "#30363d", background: "rgba(13,17,23,0.9)" }}>
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-mono font-bold text-lg" style={{ color: "#3fb950" }}>henry-notify</Link>
          <Link href="/auth/login" className="text-sm" style={{ color: "#8b949e" }}>Log in</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold text-center mb-4" style={{ color: "#e6edf3" }}>Simple, transparent pricing</h1>
        <p className="text-center mb-12" style={{ color: "#8b949e" }}>Start free. Upgrade when your product grows.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div key={p.name} className="rounded-xl p-6 border" style={{ background: "#161b22", borderColor: p.popular ? "#3fb950" : "#30363d" }}>
              {p.popular && (
                <div className="text-xs font-bold mb-3 px-2 py-0.5 rounded-full inline-block" style={{ background: "#3fb950", color: "#0d1117" }}>
                  Most Popular
                </div>
              )}
              <div className="text-sm mb-1" style={{ color: "#8b949e" }}>{p.name}</div>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-bold" style={{ color: "#e6edf3" }}>{p.price}</span>
                <span className="text-sm mb-1" style={{ color: "#8b949e" }}>{p.period}</span>
              </div>
              <ul className="space-y-2 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="text-sm flex items-center gap-2" style={{ color: "#8b949e" }}>
                    <span style={{ color: "#3fb950" }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className="block text-center py-2 rounded-md text-sm font-semibold w-full"
                style={p.popular ? { background: "#3fb950", color: "#0d1117" } : { border: "1px solid #30363d", color: "#e6edf3" }}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
