"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLondon } from "@/lib/storage/store";
import { Sparkles, Check, ChevronRight, User, Terminal, Code, Headphones, BookOpen, Compass } from "lucide-react";
import confetti from "canvas-confetti";

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, updateProfile, sources, updateSources } = useLondon();
  const [step, setStep] = useState(1);

  // Form states
  const [name, setName] = useState(profile.display_name);
  const [personality, setPersonality] = useState(profile.personality_intensity);
  const [githubUser, setGithubUser] = useState(sources.github_username || "");
  const [leetcodeUser, setLeetcodeUser] = useState(sources.leetcode_username || "");
  const [spotifyEnabled, setSpotifyEnabled] = useState<boolean>(sources.spotify_connected ?? true);

  const handleComplete = () => {
    updateProfile({
      display_name: name,
      personality_intensity: personality,
    });
    updateSources({
      github_username: githubUser,
      leetcode_username: leetcodeUser,
      spotify_connected: spotifyEnabled,
    });

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#D4AF37", "#1B2740", "#A63A2E"],
    });

    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col items-center justify-center p-6 relative font-body-md">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none floral-texture" />

      <div className="w-full max-w-2xl bg-primary-container border-2 border-brass-dark rounded-t-[3rem] rounded-b-2xl p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative z-10 card-lift">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-primary-light">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-brass-light bg-surface-card flex items-center justify-center">
              <span className="font-display-hero text-lg text-brass-light font-bold">L</span>
            </div>
            <div>
              <h2 className="font-headline-md text-xl text-brass-light">Command Calibration</h2>
              <p className="font-label-mono text-[10px] text-on-primary-container uppercase">
                Step {step} of 4 — {step === 1 ? "Scholar Identity" : step === 2 ? "Personality Tuning" : step === 3 ? "Connected Archives" : "Ready for Orbit"}
              </p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-3 h-3 rounded-full transition-all ${
                  s === step
                    ? "bg-brass-light scale-110 shadow-brass-glow"
                    : s < step
                    ? "bg-success-sage"
                    : "bg-surface-container"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Scholar Identity */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h3 className="font-headline-md text-2xl text-on-surface">What should London call you?</h3>
            <p className="font-body-md text-on-surface-variant text-sm">
              Your title appears on daily telegrams, mission logs, and cartographic notes.
            </p>
            <div>
              <label className="block font-label-mono text-xs text-brass-light uppercase mb-2">
                Scholar / Explorer Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant w-5 h-5" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Sterling"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-md pl-11 pr-4 py-3 text-on-surface input-inset focus:border-brass-light focus:outline-none"
                />
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="brass-button px-6 py-3 rounded-md font-headline-md font-semibold flex items-center gap-2"
              >
                <span>Continue</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Personality Intensity */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h3 className="font-headline-md text-2xl text-on-surface">Calibrate London's Banter</h3>
            <p className="font-body-md text-on-surface-variant text-sm">
              From purely utilitarian task tracking to witty, affectionate roasts and intellectual banter.
            </p>

            <div className="bg-primary-dark p-6 rounded-xl border border-primary-light sunken-panel space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-label-mono text-xs uppercase text-brass-light">Intensity Level</span>
                <span className="font-headline-md text-lg text-brass-light">Level {personality} / 5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={personality}
                onChange={(e) => setPersonality(parseInt(e.target.value))}
                className="w-full accent-brass-light cursor-pointer"
              />
              <div className="flex justify-between font-label-mono text-[11px] text-on-primary-container">
                <span>1: Utilitarian</span>
                <span>3: Balanced</span>
                <span>5: Full Roasts & Wit</span>
              </div>

              {/* Sample Voice Preview */}
              <div className="mt-4 p-4 rounded-lg bg-surface-card border border-brass-dark/30 font-accent-script text-lg text-brass-light leading-snug">
                {personality === 1 && '"Task logged. Due date recorded in ledger."'}
                {personality === 2 && '"Good morning. Two assignments queued for today."'}
                {personality === 3 && '"Morning. The algorithms lab is due tomorrow—let\'s get a focus block in before noon."'}
                {personality === 4 && '"i know for a fact that youtube tab is not your memory allocator code. close it, cue the turntable, and let\'s work."'}
                {personality === 5 && '"look at you, pretending to research while your compiler throws twelve warnings. drop the excuses, needle on the vinyl, let\'s execute."'}
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 text-on-surface-variant hover:text-on-surface"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="brass-button px-6 py-3 rounded-md font-headline-md font-semibold flex items-center gap-2"
              >
                <span>Continue</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Connected Sources */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h3 className="font-headline-md text-2xl text-on-surface">Connect External Data Archives</h3>
            <p className="font-body-md text-on-surface-variant text-sm">
              Telemetry feeds sync seamlessly with the Forge and your study decks.
            </p>

            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 font-label-mono text-xs text-brass-light uppercase mb-1.5">
                  <Code size={15} /> GitHub Username
                </label>
                <input
                  type="text"
                  value={githubUser}
                  onChange={(e) => setGithubUser(e.target.value)}
                  placeholder="e.g. torvalds"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-md px-4 py-2.5 text-on-surface input-inset focus:border-brass-light focus:outline-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 font-label-mono text-xs text-brass-light uppercase mb-1.5">
                  <Terminal size={15} /> LeetCode Handle
                </label>
                <input
                  type="text"
                  value={leetcodeUser}
                  onChange={(e) => setLeetcodeUser(e.target.value)}
                  placeholder="e.g. alex_sterling"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-md px-4 py-2.5 text-on-surface input-inset focus:border-brass-light focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-surface-card border border-primary-light">
                <div className="flex items-center gap-3">
                  <Headphones size={20} className="text-success-sage" />
                  <div>
                    <h4 className="font-body-md font-semibold text-sm">Spotify Soundscape Integration</h4>
                    <p className="font-label-mono text-[11px] text-ink-muted">Sync turntable spin with lo-fi playlists</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={spotifyEnabled}
                  onChange={(e) => setSpotifyEnabled(e.target.checked)}
                  className="h-5 w-5 rounded border-outline text-brass-light focus:ring-brass-light"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2 text-on-surface-variant hover:text-on-surface"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="brass-button px-6 py-3 rounded-md font-headline-md font-semibold flex items-center gap-2"
              >
                <span>Continue</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Ready for Orbit & Seed Confirmation */}
        {step === 4 && (
          <div className="space-y-6 text-center animate-in fade-in duration-300">
            <div className="w-20 h-20 rounded-full border-2 border-brass-light bg-surface-card mx-auto flex items-center justify-center shadow-brass-glow">
              <Compass size={36} className="text-brass-light animate-spin-slow" />
            </div>

            <h3 className="font-headline-md text-2xl text-brass-light">Command Center Ready</h3>
            <p className="font-body-md text-on-surface-variant text-sm max-w-md mx-auto">
              Your courses (CS-350, CS-421), task ledger, 3D Deep Work turntable, and the welcome postcard have been synchronized.
            </p>

            <div className="bg-primary-dark/80 p-4 rounded-xl border border-primary-light sunken-panel text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex items-center gap-2 text-success-sage">
                <Check size={14} /> <span>3 Core University Courses Initialized</span>
              </div>
              <div className="flex items-center gap-2 text-success-sage">
                <Check size={14} /> <span>Orbital Task Priorities Calculated (Gemini Engine)</span>
              </div>
              <div className="flex items-center gap-2 text-success-sage">
                <Check size={14} /> <span>3D Record Deck Turntable Primed with Lo-Fi</span>
              </div>
              <div className="flex items-center gap-2 text-success-sage">
                <Check size={14} /> <span>First Postcard Digest Waiting in Mailbox</span>
              </div>
            </div>

            <div className="pt-4 flex justify-center">
              <button
                onClick={handleComplete}
                className="brass-button px-8 py-3.5 rounded-md font-headline-md font-semibold text-lg flex items-center gap-3 shadow-2xl"
              >
                <Sparkles size={20} />
                <span>Enter The Command Center</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
