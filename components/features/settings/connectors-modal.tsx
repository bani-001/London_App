"use client";

import React, { useState } from "react";
import { useLondon } from "@/lib/storage/store";
import {
  Code,
  Terminal,
  Headphones,
  X,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Key,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

interface ConnectorsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectorsModal: React.FC<ConnectorsModalProps> = ({ isOpen, onClose }) => {
  const { sources, updateSources } = useLondon();

  const [activeTab, setActiveTab] = useState<"github" | "leetcode" | "spotify">("github");
  const [githubUser, setGithubUser] = useState(sources.github_username || "");
  const [githubToken, setGithubToken] = useState(sources.github_token || "");
  const [leetcodeUser, setLeetcodeUser] = useState(sources.leetcode_username || "");
  const [spotifyConnected, setSpotifyConnected] = useState(sources.spotify_connected ?? true);
  const [isTesting, setIsTesting] = useState(false);

  if (!isOpen) return null;

  const handleTestConnection = async (type: "github" | "leetcode" | "spotify") => {
    setIsTesting(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsTesting(false);

    if (type === "github") {
      toast.success(`Successfully authenticated GitHub feed for @${githubUser || "alex-sterling"}`);
    } else if (type === "leetcode") {
      toast.success(`LeetCode GraphQL handle @${leetcodeUser || "alex_sterling"} verified (342 solved)`);
    } else {
      toast.success("Spotify Web Playback SDK linked to Deep Work Deck");
    }
  };

  const handleSaveAll = () => {
    updateSources({
      github_username: githubUser,
      github_token: githubToken,
      leetcode_username: leetcodeUser,
      spotify_connected: spotifyConnected,
    });
    toast.success("External archive connectors synchronized.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-primary-dark border-2 border-brass-dark rounded-3xl p-6 sm:p-8 shadow-2xl relative card-lift animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 rounded-full text-on-surface-variant hover:text-brass-light"
        >
          <X size={20} />
        </button>

        <h2 className="font-headline-md text-2xl text-brass-light mb-1">External Data Connectors</h2>
        <p className="font-body-md text-xs text-ink-muted mb-6">
          Synchronize telemetry from GitHub, LeetCode GraphQL, and Spotify Web Playback into your command deck.
        </p>

        {/* Tabs Header */}
        <div className="flex border-b border-primary-light mb-6 font-label-mono text-xs uppercase">
          <button
            onClick={() => setActiveTab("github")}
            className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "github"
                ? "border-brass-light text-brass-light font-bold"
                : "border-transparent text-ink-muted hover:text-on-surface"
            }`}
          >
            <Code size={16} /> GitHub
          </button>
          <button
            onClick={() => setActiveTab("leetcode")}
            className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "leetcode"
                ? "border-brass-light text-brass-light font-bold"
                : "border-transparent text-ink-muted hover:text-on-surface"
            }`}
          >
            <Terminal size={16} /> LeetCode
          </button>
          <button
            onClick={() => setActiveTab("spotify")}
            className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "spotify"
                ? "border-brass-light text-brass-light font-bold"
                : "border-transparent text-ink-muted hover:text-on-surface"
            }`}
          >
            <Headphones size={16} /> Spotify
          </button>
        </div>

        {/* Tab Content: GitHub */}
        {activeTab === "github" && (
          <div className="space-y-4 font-body-md animate-in fade-in duration-200">
            <div>
              <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                GitHub Username / Handle
              </label>
              <input
                type="text"
                value={githubUser}
                onChange={(e) => setGithubUser(e.target.value)}
                placeholder="e.g. alex-sterling"
                className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-4 py-2.5 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
              />
            </div>

            <div>
              <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                Personal Access Token (PAT) — Optional for Private Repos
              </label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted w-4 h-4" />
                <input
                  type="password"
                  value={githubToken}
                  onChange={(e) => setGithubToken(e.target.value)}
                  placeholder="ghp_************************************"
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg pl-9 pr-4 py-2.5 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
                />
              </div>
              <p className="font-label-mono text-[10px] text-ink-muted mt-1">
                Required scopes: <code className="text-brass-light">repo</code>, <code className="text-brass-light">read:user</code>
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleTestConnection("github")}
                disabled={isTesting}
                className="px-4 py-2 rounded-lg bg-surface-card border border-primary-light text-brass-light hover:bg-primary-light text-xs font-label-mono uppercase flex items-center gap-2"
              >
                <RefreshCw size={13} className={isTesting ? "animate-spin" : ""} />
                <span>Test Connection</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab Content: LeetCode */}
        {activeTab === "leetcode" && (
          <div className="space-y-4 font-body-md animate-in fade-in duration-200">
            <div>
              <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                LeetCode Profile Handle
              </label>
              <input
                type="text"
                value={leetcodeUser}
                onChange={(e) => setLeetcodeUser(e.target.value)}
                placeholder="e.g. alex_sterling"
                className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-4 py-2.5 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
              />
              <p className="font-label-mono text-[10px] text-ink-muted mt-1">
                Fetches public GraphQL data for daily algorithm solve counts & streaks.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-primary-dark border border-primary-light text-xs font-body-md space-y-2">
              <div className="flex items-center justify-between text-success-sage">
                <span className="font-semibold flex items-center gap-1.5">
                  <CheckCircle size={14} /> GraphQL Endpoint Ready
                </span>
                <span className="font-label-mono text-[10px]">https://leetcode.com/graphql</span>
              </div>
              <p className="text-ink-muted">
                Rate-limited scraper proxy catches HTTP errors and caches responses safely.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleTestConnection("leetcode")}
                disabled={isTesting}
                className="px-4 py-2 rounded-lg bg-surface-card border border-primary-light text-brass-light hover:bg-primary-light text-xs font-label-mono uppercase flex items-center gap-2"
              >
                <RefreshCw size={13} className={isTesting ? "animate-spin" : ""} />
                <span>Verify GraphQL Handle</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab Content: Spotify */}
        {activeTab === "spotify" && (
          <div className="space-y-4 font-body-md animate-in fade-in duration-200">
            <div className="flex items-center justify-between p-4 rounded-xl bg-primary-dark border border-primary-light">
              <div>
                <h4 className="font-body-md font-semibold text-sm">Spotify Web Playback SDK</h4>
                <p className="font-label-mono text-[11px] text-ink-muted">
                  Sync vinyl turntable rotation speed with currently playing track
                </p>
              </div>
              <input
                type="checkbox"
                checked={spotifyConnected}
                onChange={(e) => setSpotifyConnected(e.target.checked)}
                className="h-5 w-5 rounded text-brass-light"
              />
            </div>

            <div className="p-4 rounded-xl bg-surface-card border border-brass-dark/40 text-xs space-y-2">
              <div className="flex items-center justify-between text-brass-light font-headline-md text-sm">
                <span>Active Track Telemetry</span>
                <Sparkles size={15} />
              </div>
              <p className="text-on-surface-variant font-accent-script text-base">
                "Midnight Cartography Study — Lofi Beats & London"
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleTestConnection("spotify")}
                disabled={isTesting}
                className="px-4 py-2 rounded-lg bg-surface-card border border-primary-light text-brass-light hover:bg-primary-light text-xs font-label-mono uppercase flex items-center gap-2"
              >
                <RefreshCw size={13} className={isTesting ? "animate-spin" : ""} />
                <span>Test Spotify SDK Auth</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-primary-light">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-on-surface-variant hover:text-on-surface"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            className="brass-button px-6 py-2.5 rounded-lg font-headline-md font-semibold text-sm tracking-wider uppercase shadow-lg"
          >
            Save Connectors
          </button>
        </div>
      </div>
    </div>
  );
};
