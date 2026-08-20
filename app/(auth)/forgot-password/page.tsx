"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Key, ArrowLeft, Send, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-primary-dark text-on-surface min-h-screen flex flex-col font-body-md relative overflow-hidden">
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

      <main className="flex-grow flex items-center justify-center relative z-10 px-6 pt-32 pb-12">
        <div className="relative z-10 w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
          <div className="bg-primary-dark rounded-t-[3rem] rounded-b-2xl border border-brand-brass p-8 md:p-10 shadow-2xl relative overflow-hidden card-lift">
            <div className="flex justify-center mb-6 relative">
              <div className="w-16 h-16 rounded-full border-2 border-brass-dark flex items-center justify-center bg-primary-container">
                <Key className="text-brass-light w-8 h-8" />
              </div>
            </div>

            <div className="text-center mb-8 relative z-10">
              <h2 className="font-headline-md text-2xl text-brass-light mb-1">Recover Cipher Key</h2>
              <p className="font-body-md text-on-surface-variant text-sm">
                Dispatch recovery instructions to your registered postal address
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-primary-dark border border-brass-light/40 text-center space-y-4">
                <CheckCircle size={40} className="text-success-sage mx-auto" />
                <h3 className="font-headline-md text-lg text-brass-light">Dispatch Transmitted</h3>
                <p className="font-body-md text-xs text-on-surface-variant">
                  If <strong>{email}</strong> exists in the archive, a key reset token has been dispatched.
                </p>
                <Link
                  href="/login"
                  className="brass-button px-5 py-2.5 rounded-md font-headline-md font-semibold text-xs uppercase inline-block mt-2"
                >
                  Return to Vault Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                <div>
                  <label className="block font-label-mono text-[11px] text-on-primary-container mb-1.5 uppercase tracking-wider">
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
                      className="w-full bg-surface-container-low border border-outline-variant/50 rounded-md pl-10 pr-4 py-2.5 font-body-md text-sm text-on-surface placeholder-outline-variant input-inset focus:ring-1 focus:ring-brass-light focus:border-brass-light focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full brass-button text-ink-charcoal font-headline-md font-semibold uppercase py-3 rounded-md shadow-beveled flex justify-center items-center gap-2 mt-4 tracking-wider"
                >
                  <span>Dispatch Recovery Key</span>
                  <Send size={16} />
                </button>
              </form>
            )}

            <div className="mt-6 text-center relative z-10 border-t border-primary-light/50 pt-4">
              <Link
                href="/login"
                className="text-brass-light hover:underline font-label-mono text-xs uppercase flex items-center justify-center gap-1.5"
              >
                <ArrowLeft size={14} />
                <span>Back to Entryway</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
