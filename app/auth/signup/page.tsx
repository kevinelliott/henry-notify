"use client";
export const dynamic = "force-dynamic";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0d1117" }}>
      <div className="w-full max-w-sm">
        <Link href="/" className="block text-center font-mono font-bold text-xl mb-8" style={{ color: "#3fb950" }}>
          henry-notify
        </Link>
        <div className="rounded-xl border p-8" style={{ background: "#161b22", borderColor: "#30363d" }}>
          <h1 className="text-xl font-bold mb-2" style={{ color: "#e6edf3" }}>Create your account</h1>
          <p className="text-xs mb-6" style={{ color: "#8b949e" }}>Free plan · No credit card required</p>
          {error && <div className="text-sm mb-4 p-3 rounded-lg" style={{ background: "#2d1117", color: "#f85149", border: "1px solid #f85149" }}>{error}</div>}
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "#8b949e" }}>Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="w-full px-3 py-2 rounded-md text-sm border focus:outline-none"
                style={{ background: "#0d1117", borderColor: "#30363d", color: "#e6edf3" }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1.5" style={{ color: "#8b949e" }}>Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6}
                className="w-full px-3 py-2 rounded-md text-sm border focus:outline-none"
                style={{ background: "#0d1117", borderColor: "#30363d", color: "#e6edf3" }}
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full py-2 rounded-md font-semibold text-sm"
              style={{ background: "#3fb950", color: "#0d1117", opacity: loading ? 0.6 : 1 }}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
          <p className="mt-4 text-center text-xs" style={{ color: "#8b949e" }}>
            Already have an account?{" "}
            <Link href="/auth/login" style={{ color: "#58a6ff" }}>Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
