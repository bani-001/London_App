"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  Settings,
  Sliders,
  Cable,
  Moon,
  Type,
  Trash2,
  Download,
  CheckCircle,
  Save,
  Code,
  Terminal,
  Headphones,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { ConnectorsModal } from "@/components/features/settings/connectors-modal";

export default function SettingsPage() {
  const {
    profile,
    updateProfile,
    sources,
    updateSources,
    purgeDemoData,
    tasks,
    notes,
    courses,
    gradeEntries,
    todayHealth,
    isLoaded,
  } = useLondon();

  // Local editable settings state
  const [displayName, setDisplayName] = useState(profile.display_name);
  const [personality, setPersonality] = useState(profile.personality_intensity);
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(true);
  const [quietStart, setQuietStart] = useState(profile.quiet_hours_start);
  const [quietEnd, setQuietEnd] = useState(profile.quiet_hours_end);
  const [selectedFont, setSelectedFont] = useState<"fraunces" | "ibm">("fraunces");

  const [isConnectorsModalOpen, setIsConnectorsModalOpen] = useState(false);

  // Connected accounts
  const [githubUser, setGithubUser] = useState(sources.github_username || "alex-sterling");
  const [leetcodeUser, setLeetcodeUser] = useState(sources.leetcode_username || "alex_sterling");
  const [spotifyConnected, setSpotifyConnected] = useState<boolean>(sources.spotify_connected ?? true);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const handleSave = () => {
    updateProfile({
      display_name: displayName,
      personality_intensity: personality,
      quiet_hours_start: quietStart,
      quiet_hours_end: quietEnd,
    });
    updateSources({
      github_username: githubUser,
      leetcode_username: leetcodeUser,
      spotify_connected: spotifyConnected,
    });
    toast.success("Command parameters calibrated and saved.");
  };

  const handleExportJSON = () => {
    const exportData = {
      profile,
      sources,
      tasks,
      notes,
      courses,
      gradeEntries,
      todayHealth,
      exportedAt: new Date().toISOString(),
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `london-backup-${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success("Complete JSON ledger downloaded.");
  };

  const handlePurgeDemo = () => {
    if (window.confirm("Purge initial demo records from your active ledger?")) {
      purgeDemoData();
      toast.success("Demo entries purged.");
    }
  };

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-8 relative z-10">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                System Calibration
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// LNDN-AI CONFIGURATIONS</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">Command Configurations</h1>
          </div>

          <div className="flex items-center gap-2 bg-surface-card px-4 py-2 rounded-full border border-primary-light">
            <div className="w-2.5 h-2.5 rounded-full bg-success-sage animate-pulse" />
            <span className="font-label-mono text-xs text-on-surface">Systems Online & Synchronized</span>
          </div>
        </header>

        {/* 2-Column Layout: Settings Sections vs London Avatar Dock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Config Categories */}
          <div className="lg:col-span-8 space-y-6">
            {/* Category: Scholar Profile */}
            <section className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-xl card-lift space-y-4">
              <h3 className="font-headline-md text-xl text-brass-light flex items-center gap-2">
                <Sliders size={18} /> Scholar Identity
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-mono text-xs text-brass-light uppercase mb-1.5">
                    Callsign / Display Name
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-primary-dark border border-outline-variant/60 rounded-lg px-4 py-2 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
                  />
                </div>

                <div>
                  <label className="block font-label-mono text-xs text-brass-light uppercase mb-1.5">
                    Primary Timezone
                  </label>
                  <input
                    type="text"
                    disabled
                    value={profile.timezone}
                    className="w-full bg-primary-dark border border-outline-variant/30 rounded-lg px-4 py-2 text-sm text-ink-muted cursor-not-allowed"
                  />
                </div>
              </div>
            </section>

            {/* Category: Personality Intensity */}
            <section className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-xl card-lift space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-md text-xl text-brass-light flex items-center gap-2">
                  <Sparkles size={18} /> Personality Intensity
                </h3>
                <span className="font-label-mono text-xs text-brass-light font-bold">
                  Level {personality} / 5
                </span>
              </div>
              <p className="font-body-md text-xs text-on-surface-variant">
                Adjust the degree of academic rigor, affectionate wit, and conversational flourish in London's spoken responses.
              </p>

              <input
                type="range"
                min={1}
                max={5}
                value={personality}
                onChange={(e) => setPersonality(parseInt(e.target.value))}
                className="w-full accent-brass-light cursor-pointer"
              />

              <div className="flex justify-between font-label-mono text-[11px] text-on-primary-container">
                <span>Utilitarian</span>
                <span>Balanced</span>
                <span>Theatrical & Witty</span>
              </div>

              <div className="p-3.5 rounded-xl bg-primary-dark border border-primary-light/60 font-accent-script text-lg text-brass-light leading-snug">
                {personality === 1 && '"Command acknowledged. Updating task ledger."'}
                {personality === 2 && '"Two assignments are approaching their deadline milestones."'}
                {personality === 3 && '"Operating systems lab due in 48 hours. Let\'s get a focus session in before evening."'}
                {personality === 4 && '"i know for a fact that youtube tab is not your memory allocator code. close it, cue the turntable, and let\'s execute."'}
                {personality === 5 && '"look at you, pretending to research while your compiler throws twelve warnings. drop the excuses, needle on the vinyl, let\'s ship."'}
              </div>
            </section>

            {/* Category: Connected Archives */}
            <section className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-xl card-lift space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-md text-xl text-brass-light flex items-center gap-2">
                  <Cable size={18} /> Connected Archives & Feeds
                </h3>
                <button
                  type="button"
                  onClick={() => setIsConnectorsModalOpen(true)}
                  className="brass-button px-4 py-1.5 rounded-lg font-headline-md text-xs uppercase font-semibold flex items-center gap-1.5 shadow-md"
                >
                  <Cable size={13} />
                  <span>Configure OAuth & Connectors</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* GitHub */}
                <div className="p-4 rounded-2xl bg-primary-dark border border-primary-light flex flex-col items-center text-center space-y-2 sunken-panel">
                  <div className="w-10 h-10 rounded-full bg-surface-card flex items-center justify-center text-brass-light border border-brass-dark">
                    <Code size={20} />
                  </div>
                  <h4 className="font-body-md text-sm font-semibold">GitHub Feed</h4>
                  <input
                    type="text"
                    value={githubUser}
                    onChange={(e) => setGithubUser(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/60 rounded px-2 py-1 text-xs text-center text-on-surface"
                  />
                  <span className="font-label-mono text-[10px] text-success-sage">Connected</span>
                </div>

                {/* LeetCode */}
                <div className="p-4 rounded-2xl bg-primary-dark border border-primary-light flex flex-col items-center text-center space-y-2 sunken-panel">
                  <div className="w-10 h-10 rounded-full bg-surface-card flex items-center justify-center text-status-amber border border-status-amber">
                    <Terminal size={20} />
                  </div>
                  <h4 className="font-body-md text-sm font-semibold">LeetCode</h4>
                  <input
                    type="text"
                    value={leetcodeUser}
                    onChange={(e) => setLeetcodeUser(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/60 rounded px-2 py-1 text-xs text-center text-on-surface"
                  />
                  <span className="font-label-mono text-[10px] text-success-sage">Connected</span>
                </div>

                {/* Spotify */}
                <div className="p-4 rounded-2xl bg-primary-dark border border-primary-light flex flex-col items-center text-center space-y-2 sunken-panel">
                  <div className="w-10 h-10 rounded-full bg-surface-card flex items-center justify-center text-success-sage border border-success-sage">
                    <Headphones size={20} />
                  </div>
                  <h4 className="font-body-md text-sm font-semibold">Spotify Deck</h4>
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      checked={spotifyConnected}
                      onChange={(e) => setSpotifyConnected(e.target.checked)}
                      className="h-4 w-4 rounded text-brass-light"
                    />
                    <span className="font-label-mono text-xs text-ink-muted">Active</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Category: Quiet Hours */}
            <section className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-xl card-lift plaid-texture space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-md text-xl text-brass-light flex items-center gap-2">
                  <Moon size={18} /> Quiet Hours & Silence Protocol
                </h3>
                <input
                  type="checkbox"
                  checked={quietHoursEnabled}
                  onChange={(e) => setQuietHoursEnabled(e.target.checked)}
                  className="h-5 w-5 rounded text-brass-light"
                />
              </div>
              <p className="font-body-md text-xs text-on-surface-variant">
                Suppress non-critical atmospheric alerts during deep sleep or evening focus blocks.
              </p>

              <div className="flex items-center gap-4 pt-1">
                <div className="bg-primary-dark px-4 py-2 rounded-lg border border-outline-variant font-label-mono text-xs text-brass-light">
                  {quietStart}
                </div>
                <span className="text-xs text-ink-muted">to</span>
                <div className="bg-primary-dark px-4 py-2 rounded-lg border border-outline-variant font-label-mono text-xs text-brass-light">
                  {quietEnd}
                </div>
              </div>
            </section>

            {/* Category: Data Management */}
            <section className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
              <h3 className="font-headline-md text-xl text-brass-light">Data Archive & Purge</h3>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={handleExportJSON}
                  className="px-4 py-2.5 rounded-lg bg-primary-dark border border-primary-light text-brass-light hover:bg-primary-light transition-colors flex items-center gap-2 font-label-mono text-xs uppercase"
                >
                  <Download size={14} />
                  <span>Export Full JSON Archive</span>
                </button>
                <button
                  onClick={handlePurgeDemo}
                  className="px-4 py-2.5 rounded-lg bg-alert-rust/20 border border-alert-rust text-alert-rust hover:bg-alert-rust hover:text-white transition-colors flex items-center gap-2 font-label-mono text-xs uppercase"
                >
                  <Trash2 size={14} />
                  <span>Purge Initial Demo Data</span>
                </button>
              </div>
            </section>
          </div>

          {/* Right Column: London Avatar Dock & Save Button */}
          <aside className="lg:col-span-4 sticky top-32 space-y-4">
            <div className="bg-surface-card border-2 border-brass-dark/70 rounded-3xl p-6 shadow-2xl card-lift text-center flex flex-col items-center">
              {/* Avatar Frame with Arched Border */}
              <div className="w-40 h-48 rounded-t-full border-2 border-brass-light overflow-hidden bg-primary-dark shadow-2xl relative mb-4">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk-5PP0kchUTrwJ_Mc7PXFiCYY_L2xK1cACpEc0DExClkgaRNmHog3Bn8bA6bzEqTixvc4wxg4FbG2iLnBXV0UAszMH5LAzkgDdT-cAOnQk_zl8whvbfgI-NMMv5qwQKFs0yaMLwKc8ICfJOloedhK-Uek4XoDdkR4uaXEwqMlxh1tpTlIw7mBck9cUaGxFOxzLswothWsOZXqsrmY5pjh6y-gyEyMuN3hHhT6APFDyGb1mXnhmCR8KSzqEZu1xrxG9g"
                  alt="London Avatar"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Brass Plaque */}
              <div className="enamel-plaque px-4 py-1 rounded-md mb-3">
                <span className="font-display-hero text-sm text-white font-bold tracking-widest uppercase">
                  London
                </span>
              </div>

              <p className="font-accent-script text-lg text-on-tertiary-container mb-6 px-2">
                "I stand ready to calibrate my parameters to suit your study preferences."
              </p>

              <button
                onClick={handleSave}
                className="w-full brass-button py-3.5 rounded-xl font-headline-md font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-2xl"
              >
                <Save size={16} />
                <span>Save Configurations</span>
              </button>
            </div>
          </aside>
        </div>

        <ConnectorsModal
          isOpen={isConnectorsModalOpen}
          onClose={() => setIsConnectorsModalOpen(false)}
        />
      </main>
    </div>
  );
}
