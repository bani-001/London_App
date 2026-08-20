"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLondon } from "@/lib/storage/store";
import {
  Compass,
  Layers,
  Sparkles,
  BookOpen,
  Settings,
  Mail,
  Terminal,
  Plus,
  Flame,
  Search,
  Play,
} from "lucide-react";

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const { recalculatePriorities, isPrioritizing, addTask } = useLondon();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!isOpen) return null;

  const navigateTo = (path: string) => {
    router.push(path);
    setIsOpen(false);
  };

  const handleQuickTask = () => {
    if (!search.trim()) return;
    addTask({
      title: search,
      category: "personal",
      due_date: new Date(Date.now() + 86400000).toISOString(),
      effort_estimate_mins: 30,
      source: "manual",
      priority_score: 70.0,
      priority_reasoning: "Created via Command Palette Quick Action.",
      status: "todo",
    });
    setSearch("");
    navigateTo("/tasks");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
      <div className="w-full max-w-xl bg-primary-dark border-2 border-brass-dark rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input */}
        <div className="p-4 border-b border-primary-light flex items-center gap-3 bg-primary-container">
          <Search size={20} className="text-brass-light" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a command or quick task... (Esc to close)"
            className="flex-1 bg-transparent border-none text-on-surface placeholder-ink-muted text-base focus:outline-none font-body-md"
            autoFocus
          />
          <kbd className="px-2 py-0.5 rounded bg-surface-card border border-outline-variant font-label-mono text-[10px] text-brass-light">
            ESC
          </kbd>
        </div>

        {/* Navigation & Action Options */}
        <div className="p-3 max-h-80 overflow-y-auto space-y-1 font-body-md text-sm">
          {search.trim() && (
            <button
              onClick={handleQuickTask}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-surface-card border border-brass-light/40 hover:bg-brass-dark hover:text-ink-charcoal transition-all text-left group"
            >
              <div className="flex items-center gap-3">
                <Plus size={16} className="text-brass-light group-hover:text-ink-charcoal" />
                <span>
                  Create Task: <strong>"{search}"</strong>
                </span>
              </div>
              <span className="font-label-mono text-[10px] uppercase text-brass-light group-hover:text-ink-charcoal">
                Enter ↵
              </span>
            </button>
          )}

          <div className="px-3 py-1 font-label-mono text-[10px] uppercase text-brass-dark tracking-wider">
            Navigation
          </div>

          <button
            onClick={() => navigateTo("/atlas")}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-primary-light transition-colors text-left"
          >
            <Compass size={17} className="text-brass-light" />
            <span>Open The Atlas (Parchment Map)</span>
          </button>

          <button
            onClick={() => navigateTo("/tasks")}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-primary-light transition-colors text-left"
          >
            <Layers size={17} className="text-brass-light" />
            <span>Open Task Ledger</span>
          </button>

          <button
            onClick={() => navigateTo("/deck")}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-primary-light transition-colors text-left"
          >
            <Play size={17} className="text-groove-teal" />
            <span>Start Deep Work Deck (3D Turntable)</span>
          </button>

          <button
            onClick={() => navigateTo("/archive")}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-primary-light transition-colors text-left"
          >
            <BookOpen size={17} className="text-brass-light" />
            <span>Open Native Archive Notes</span>
          </button>

          <button
            onClick={() => navigateTo("/digest")}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-primary-light transition-colors text-left"
          >
            <Mail size={17} className="text-alert-rust" />
            <span>View Postcard Digest</span>
          </button>

          <button
            onClick={() => navigateTo("/settings")}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-primary-light transition-colors text-left"
          >
            <Settings size={17} className="text-on-surface-variant" />
            <span>Command Settings</span>
          </button>

          <div className="px-3 py-1 font-label-mono text-[10px] uppercase text-brass-dark tracking-wider pt-2">
            Intelligence
          </div>

          <button
            onClick={async () => {
              await recalculatePriorities();
              setIsOpen(false);
            }}
            disabled={isPrioritizing}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-primary-light transition-colors text-left text-brass-light"
          >
            <Sparkles size={17} className={isPrioritizing ? "animate-spin" : ""} />
            <span>{isPrioritizing ? "Evaluating orbital priorities..." : "Recalculate Priorities (Gemini)"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
