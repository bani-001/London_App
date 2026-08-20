"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  Terminal,
  Flame,
  GitCommit,
  GitPullRequest,
  CheckCircle2,
  Plus,
  ExternalLink,
  Code,
  Sparkles,
  RefreshCw,
  Layers,
} from "lucide-react";
import { toast } from "sonner";

interface ForgeEntry {
  id: string;
  type: "leetcode" | "github_commit" | "pr_review";
  title: string;
  repoOrProblem: string;
  tag: string;
  timeAgo: string;
  difficulty?: "Easy" | "Medium" | "Hard";
}

export default function ForgePage() {
  const { sources, isLoaded } = useLondon();
  const [isSolveModalOpen, setIsSolveModalOpen] = useState(false);
  const [problemTitle, setProblemTitle] = useState("");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [categoryTag, setCategoryTag] = useState("Algorithms");

  const [entries, setEntries] = useState<ForgeEntry[]>([
    {
      id: "fe_1",
      type: "leetcode",
      title: "Course Schedule II (Topological Sort)",
      repoOrProblem: "LeetCode #210",
      tag: "Algorithms",
      timeAgo: "2 hrs ago",
      difficulty: "Medium",
    },
    {
      id: "fe_2",
      type: "github_commit",
      title: "refactor: implement clock page replacement policy in memory manager",
      repoOrProblem: "london/core/vm-pager.c",
      tag: "Systems",
      timeAgo: "5 hrs ago",
    },
    {
      id: "fe_3",
      type: "pr_review",
      title: "fix: eliminate socket connection leak in worker pool",
      repoOrProblem: "open-source/telemetry-cli",
      tag: "Networking",
      timeAgo: "1 day ago",
    },
    {
      id: "fe_4",
      type: "leetcode",
      title: "Trapping Rain Water (Two Pointers)",
      repoOrProblem: "LeetCode #42",
      tag: "Dynamic Programming",
      timeAgo: "2 days ago",
      difficulty: "Hard",
    },
  ]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const handleLogSolve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemTitle.trim()) return;

    const newEntry: ForgeEntry = {
      id: "fe_" + Date.now(),
      type: "leetcode",
      title: problemTitle,
      repoOrProblem: "LeetCode Ingestion",
      tag: categoryTag,
      timeAgo: "Just now",
      difficulty,
    };

    setEntries([newEntry, ...entries]);
    toast.success("Algorithm milestone forged into development matrix!");
    setProblemTitle("");
    setIsSolveModalOpen(false);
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
                Development Telemetry
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// THE FORGE COMMAND CENTER</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">The Forge</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSolveModalOpen(true)}
              className="brass-button px-5 py-2.5 rounded-lg flex items-center gap-2 font-headline-md font-semibold text-sm shadow-lg tracking-wider uppercase"
            >
              <Plus size={16} />
              <span>Log Algorithm Solve</span>
            </button>
          </div>
        </header>

        {/* Bento Grid: Flame Streak & 90-Day Git Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Flame Streak Card */}
          <section className="lg:col-span-4 bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-2xl card-lift relative overflow-hidden flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <span className="font-label-mono text-xs text-brass-light uppercase tracking-widest">
                Forge Heat Streak
              </span>
              <Flame size={22} className="text-alert-rust animate-pulse" />
            </div>

            <div className="my-6">
              <div className="flex items-baseline gap-2">
                <span className="font-display-hero text-6xl md:text-7xl text-brass-light font-bold">142</span>
                <span className="font-label-mono text-xs text-ink-muted">Consecutive Days</span>
              </div>
              <p className="font-accent-script text-base text-on-tertiary-container mt-1">
                "systems and code pipelines synchronized without interruption."
              </p>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between font-label-mono text-[10px] text-ink-muted">
                <span>Daily Quota Target</span>
                <span>85% Completed</span>
              </div>
              <div className="w-full h-2.5 bg-primary-dark rounded-full overflow-hidden sunken-panel">
                <div className="h-full bg-gradient-to-r from-status-amber to-alert-rust w-[85%] rounded-full shadow-[0_0_10px_rgba(201,125,50,0.8)]" />
              </div>
            </div>
          </section>

          {/* Contribution Matrix */}
          <section className="lg:col-span-8 bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-2xl card-lift flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code size={18} className="text-brass-light" />
                <h3 className="font-headline-md text-lg text-brass-light">Git Contribution Matrix</h3>
              </div>
              <span className="font-label-mono text-xs text-ink-muted">Last 90 Days ({sources.github_username || "alex-sterling"})</span>
            </div>

            {/* Simulated Heatmap Grid */}
            <div className="grid grid-cols-16 gap-1.5 sm:gap-2 h-36 bg-primary-dark p-3 rounded-2xl sunken-panel overflow-hidden relative items-center">
              {Array.from({ length: 112 }).map((_, i) => {
                const intensity = (i * 17 + 23) % 10;
                let bgClass = "bg-surface-container-high";
                if (intensity > 7) bgClass = "bg-brass-light shadow-[0_0_6px_rgba(212,175,55,0.6)]";
                else if (intensity > 4) bgClass = "bg-brass-dark";
                else if (intensity > 2) bgClass = "bg-status-amber/40";

                return <div key={i} className={`h-full rounded-[3px] transition-colors duration-300 ${bgClass}`} />;
              })}
            </div>

            <div className="flex items-center justify-between pt-3 font-label-mono text-[10px] text-ink-muted">
              <span>Less Active</span>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-[2px] bg-surface-container-high" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-status-amber/40" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-brass-dark" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-brass-light" />
              </div>
              <span>Highly Active</span>
            </div>
          </section>
        </div>

        {/* Forge Code & Milestone Ledger */}
        <section className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-primary-light pb-4">
            <h3 className="font-headline-md text-2xl text-brass-light flex items-center gap-2">
              <Terminal size={20} /> Development Ledger & Solves
            </h3>
            <span className="font-label-mono text-xs text-ink-muted">{entries.length} Artifacts Forged</span>
          </div>

          <div className="space-y-3">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-primary-dark/80 border border-primary-light hover:border-brass-dark transition-all card-lift group"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-card border border-brass-light/40 flex items-center justify-center text-status-amber group-hover:shadow-brass-glow transition-all shrink-0">
                    {entry.type === "leetcode" ? (
                      <Terminal size={18} />
                    ) : entry.type === "github_commit" ? (
                      <GitCommit size={18} />
                    ) : (
                      <GitPullRequest size={18} />
                    )}
                  </div>
                  <div>
                    <h4 className="font-label-mono text-sm text-on-surface font-semibold group-hover:text-brass-light transition-colors">
                      {entry.title}
                    </h4>
                    <p className="font-body-md text-xs text-ink-muted">{entry.repoOrProblem}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-3 sm:mt-0 self-end sm:self-center">
                  {entry.difficulty && (
                    <span
                      className={`px-2 py-0.5 rounded font-label-mono text-[10px] font-bold border ${
                        entry.difficulty === "Easy"
                          ? "bg-success-sage/20 text-success-sage border-success-sage/40"
                          : entry.difficulty === "Medium"
                          ? "bg-status-amber/20 text-status-amber border-status-amber/40"
                          : "bg-alert-rust/20 text-alert-rust border-alert-rust/40"
                      }`}
                    >
                      {entry.difficulty}
                    </span>
                  )}
                  <span className="px-2 py-0.5 bg-surface-container text-brass-light font-label-mono text-[10px] rounded border border-primary-light uppercase">
                    {entry.tag}
                  </span>
                  <span className="font-label-mono text-xs text-ink-muted">{entry.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Modal: Log Algorithm Solve */}
        {isSolveModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-primary-dark border-2 border-brass-dark rounded-3xl p-6 sm:p-8 shadow-2xl relative card-lift animate-in fade-in zoom-in-95 duration-200">
              <h2 className="font-headline-md text-2xl text-brass-light mb-1">Log Algorithm / LeetCode Solve</h2>
              <p className="font-body-md text-xs text-ink-muted mb-6">
                Commits problem metadata to your telemetry ledger.
              </p>

              <form onSubmit={handleLogSolve} className="space-y-4 font-body-md">
                <div>
                  <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                    Problem Title & ID
                  </label>
                  <input
                    type="text"
                    required
                    value={problemTitle}
                    onChange={(e) => setProblemTitle(e.target.value)}
                    placeholder="e.g. Alien Dictionary (Graph DFS)"
                    className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-4 py-2.5 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Difficulty Rating
                    </label>
                    <select
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value as "Easy" | "Medium" | "Hard")}
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Category Tag
                    </label>
                    <input
                      type="text"
                      value={categoryTag}
                      onChange={(e) => setCategoryTag(e.target.value)}
                      placeholder="e.g. Dynamic Programming"
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-primary-light">
                  <button
                    type="button"
                    onClick={() => setIsSolveModalOpen(false)}
                    className="px-4 py-2 text-sm text-on-surface-variant hover:text-on-surface"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="brass-button px-6 py-2 rounded-lg font-headline-md font-semibold text-sm tracking-wider uppercase shadow-lg"
                  >
                    Forge Solve
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
