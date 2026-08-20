"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, LogIn, Key, AlertCircle, CheckCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("alex@command-center.london");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Simulate authentication transition
    setTimeout(() => {
      if (!email || !password) {
        setError("Please enter valid credentials to access the ledger.");
        setLoading(false);
        return;
      }
      setLoading(false);
      router.push("/dashboard");
    }, 700);
  };

  return (
    <div className="bg-primary-dark text-on-surface min-h-screen flex flex-col font-body-md relative overflow-hidden">
      {/* Top Header Logo */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-center items-center px-6 pt-4 pb-8 rounded-b-full bg-primary-dark border-b-2 border-brass-dark shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-brass-light bg-surface-card flex items-center justify-center shadow-inner">
            <span className="font-display-hero text-xl text-brass-light font-bold">L</span>
          </div>
          <span className="font-display-hero text-3xl text-brass-light tracking-widest uppercase">
            London
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center relative z-10 px-6 pt-32 pb-12">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0 bg-primary-dark">
          <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none floral-texture" />
          <div className="absolute inset-0 bg-black/40 pointer-events-none" />
        </div>

        {/* Authentication Card */}
        <div className="relative z-10 w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
          <div className="bg-primary-dark rounded-t-[3rem] rounded-b-2xl border border-brand-brass p-8 md:p-10 shadow-2xl relative overflow-hidden card-lift">
            {/* Top Gilded Gradient Bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brass-dark via-brass-light to-brass-dark opacity-75" />

            {/* Knocker Motif */}
            <div className="flex justify-center mb-6 relative">
              <div className="w-16 h-16 rounded-full border-2 border-brass-dark flex items-center justify-center bg-primary-container shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
                <Key className="text-brass-light w-8 h-8" />
              </div>
            </div>

            {/* Header Text */}
            <div className="text-center mb-8 relative z-10">
              <h2 className="font-headline-md text-2xl text-brass-light mb-1">Enter the Ledger</h2>
              <p className="font-body-md text-on-surface-variant text-sm">
                Identify yourself to calibrate the command center
              </p>
            </div>

            {error && (
              <div className="mb-6 p-3 rounded-lg bg-alert-rust/20 border border-alert-rust text-white text-xs flex items-center gap-2">
                <AlertCircle size={16} className="text-alert-rust shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5 relative z-10">
              {/* Email Field */}
              <div>
                <label className="block font-label-mono text-[11px] text-on-primary-container mb-2 uppercase tracking-wider">
                  Correspondence Addr.
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="alias@domain.com"
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-md pl-10 pr-4 py-3 font-body-md text-sm text-on-surface placeholder-outline-variant input-inset focus:ring-1 focus:ring-brass-light focus:border-brass-light focus:outline-none transition-shadow"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block font-label-mono text-[11px] text-on-primary-container mb-2 uppercase tracking-wider">
                  Cipher Key
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant w-5 h-5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-md pl-10 pr-4 py-3 font-body-md text-sm text-on-surface placeholder-outline-variant input-inset focus:ring-1 focus:ring-brass-light focus:border-brass-light focus:outline-none transition-shadow"
                  />
                </div>
                <div className="flex justify-end mt-2">
                  <a href="#" className="font-label-mono text-[11px] text-brass-dark hover:text-brass-light transition-colors">
                    Recover Key?
                  </a>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full brass-button text-ink-charcoal font-headline-md font-semibold uppercase py-3.5 rounded-md shadow-beveled flex justify-center items-center gap-2 mt-4 tracking-wider"
              >
                <span>{loading ? "Unlocking Vault..." : "Unlock Vault"}</span>
                <LogIn size={16} />
              </button>
            </form>

            <div className="mt-8 text-center relative z-10 border-t border-primary-light/50 pt-4">
              <p className="font-body-md text-on-surface-variant text-xs">
                First session?{" "}
                <Link
                  href="/onboarding"
                  className="text-brass-light hover:underline underline-offset-4 font-semibold"
                >
                  Launch First-Run Onboarding
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
