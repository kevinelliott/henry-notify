import Link from "next/link";

const PLANS = [
  { name: "Free", price: "$0", desc: "For side projects", features: ["1 project", "5 announcements/month", "30-day history", "henry-notify branding"], cta: "Get started", href: "/auth/signup", highlight: false },
  { name: "Starter", price: "$9/mo", desc: "For indie makers", features: ["5 projects", "Unlimited announcements", "1-year history", "Custom badge color & position", "Remove branding"], cta: "Start Starter", href: "/auth/signup", highlight: true },
  { name: "Growth", price: "$29/mo", desc: "For growing teams", features: ["Unlimited projects", "Unlimited announcements", "Unlimited history", "API access", "Custom widget domain", "Priority support"], cta: "Start Growth", href: "/auth/signup", highlight: false },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">🔔 henry-notify</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">Simple pricing</h1>
        <p className="text-center text-gray-500 mb-12">Headway charges $29/mo. Beamer charges $49/mo. We think that&apos;s too much.</p>
        <div className="grid grid-cols-3 gap-6">
          {PLANS.map(plan => (
            <div key={plan.name} className={`rounded-2xl p-6 border-2 ${plan.highlight ? "border-indigo-500 shadow-lg" : "border-gray-100"}`}>
              {plan.highlight && <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-3">Most popular</div>}
              <h2 className="text-xl font-bold text-gray-900">{plan.name}</h2>
              <div className="text-3xl font-bold text-gray-900 my-3">{plan.price}</div>
              <p className="text-sm text-gray-500 mb-5">{plan.desc}</p>
              <Link href={plan.href} className={`block text-center py-2.5 rounded-xl text-sm font-medium mb-6 ${plan.highlight ? "bg-indigo-600 text-white hover:bg-indigo-700" : "border border-gray-200 text-gray-700 hover:bg-gray-50"}`}>
                {plan.cta}
              </Link>
              <ul className="space-y-2">
                {plan.features.map(f => <li key={f} className="text-sm text-gray-600 flex items-center gap-2"><span className="text-green-500">✓</span>{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
