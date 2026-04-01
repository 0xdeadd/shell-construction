"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, HardHat } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        setError("Invalid password. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-rust p-4 rounded mb-4">
            <HardHat className="w-10 h-10 text-safety-yellow" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-cream uppercase">
            Admin Login
          </h1>
          <p className="text-concrete-light text-sm mt-2">
            Shell Construction Job Management
          </p>
        </div>

        <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6 sm:p-8">
          {error && (
            <div className="bg-red-900/20 border border-red-800 p-3 flex items-center gap-2 mb-4">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-concrete" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream pl-10 pr-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
                  placeholder="Enter admin password"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-rust hover:bg-rust-light disabled:bg-concrete-dark text-cream font-heading font-bold uppercase tracking-wider px-6 py-3 transition-colors border-2 border-rust-light disabled:border-concrete"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
