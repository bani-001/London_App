"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  Inbox,
  Sparkles,
  CheckCircle,
  Clock,
  Tag,
  ArrowRight,
  Send,
  Calendar,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

interface ClassifiedItem {
  id: string;
  raw: string;
  title: string;
  category: any;
  effort: number;
  urgency: string;
  dueDate: string;
}

export default function RemindersInboxPage() {
  const { addTask, classifyReminderSnippet, isLoaded } = useLondon();
  const [rawInput, setRawInput] = useState("");
  const [isClassifying, setIsClassifying] = useState(false);
  const [pendingItems, setPendingItems] = useState<ClassifiedItem[]>([
    {
      id: "rm_1",
      raw: "Professor Turing emailed: CS 350 Lab 2 deadline shifted to Friday 18:00 due to server maintenance.",
      title: "[CS 350] Lab 2 Kernel Page Allocator Final Submission",
      category: "academics",
      effort: 90,
      urgency: "Urgent",
      dueDate: new Date(Date.now() + 2 * 86400000).toISOString(),
    },
    {
      id: "rm_2",
      raw: "Remember to drink water and do 15 min mobility stretches before evening focus deck.",
      title: "Hydration & Spinal Mobility Routine",
      category: "health",
      effort: 20,
      urgency: "Normal",
      dueDate: new Date(Date.now() + 6 * 3600000).toISOString(),
    },
  ]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const handleTriage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawInput.trim()) return;

    setIsClassifying(true);
    setTimeout(() => {
      const parsed = classifyReminderSnippet(rawInput);
      const newItem: ClassifiedItem = {
        id: "rm_" + Date.now(),
        raw: rawInput,
        title: parsed.title,
        category: parsed.category,
        effort: parsed.effort,
        urgency: parsed.urgency,
        dueDate: parsed.dueDate,
      };

      setPendingItems([newItem, ...pendingItems]);
      setRawInput("");
      setIsClassifying(false);
      toast.success("Snippet classified by London's intelligence engine!");
    }, 700);
  };

  const handleConfirmTask = (item: ClassifiedItem) => {
    addTask({
      title: item.title,
      description: item.raw,
      category: item.category,
      due_date: item.dueDate,
      effort_estimate_mins: item.effort,
      source: "reminder_inbox",
      priority_score: item.urgency === "Urgent" ? 90.0 : 70.0,
      priority_reasoning: `Extracted & classified from reminder snippet.`,
      status: "todo",
    });

    setPendingItems((prev) => prev.filter((i) => i.id !== item.id));
    toast.success("Objective committed to Task Ledger & Atlas!");
  };

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-8 relative z-10">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                Raw Ingestion
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// BRAIN DUMP & TRIAGE</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">Reminders & Brain Dump</h1>
          </div>
        </header>

        {/* Raw Ingestion Form */}
        <div className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-2xl card-lift space-y-4">
          <h3 className="font-headline-md text-xl text-brass-light flex items-center gap-2">
            <Inbox size={20} /> Raw Snippet Ingestion
          </h3>
          <p className="font-body-md text-xs text-on-surface-variant">
            Paste unformatted email snippets, Slack threads, professor announcements, or quick thoughts. London will extract title, category, effort estimate, and due date.
          </p>

          <form onSubmit={handleTriage} className="space-y-4">
            <textarea
              rows={3}
              required
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="e.g. TA posted in Discord: midterm quiz 2 is on Friday covering DFS/BFS and Graph coloring..."
              className="w-full bg-primary-dark border border-outline-variant/60 rounded-xl p-4 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light font-body-md"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isClassifying}
                className="brass-button px-6 py-2.5 rounded-lg font-headline-md font-semibold text-sm tracking-wider uppercase shadow-lg flex items-center gap-2"
              >
                <Sparkles size={16} className={isClassifying ? "animate-spin" : ""} />
                <span>{isClassifying ? "Triaging..." : "Triage & Classify"}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Classified Pending Reminders */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-primary-light pb-3">
            <h3 className="font-headline-md text-2xl text-on-surface">Classified Inbox ({pendingItems.length})</h3>
            <span className="font-label-mono text-xs text-ink-muted">Awaiting confirmation</span>
          </div>

          {pendingItems.length === 0 ? (
            <div className="p-12 text-center bg-surface-card rounded-2xl border border-primary-light">
              <CheckCircle size={40} className="text-success-sage mx-auto mb-3 opacity-80" />
              <h4 className="font-headline-md text-xl text-brass-light mb-1">Inbox Zero</h4>
              <p className="font-body-md text-xs text-ink-muted">All raw snippets have been committed to the ledger.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-card border border-primary-light rounded-2xl p-6 shadow-xl card-lift flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase">
                        {item.category}
                      </span>
                      <span
                        className={`font-label-mono text-[10px] px-2 py-0.5 rounded uppercase font-semibold ${
                          item.urgency === "Urgent" ? "bg-alert-rust text-white" : "bg-primary-dark text-ink-muted"
                        }`}
                      >
                        {item.urgency}
                      </span>
                    </div>

                    <h4 className="font-headline-md text-lg text-brass-light font-semibold">
                      {item.title}
                    </h4>

                    <p className="font-body-md text-xs text-on-surface-variant bg-primary-dark p-3 rounded-lg border border-primary-light/60 font-mono">
                      "{item.raw}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-primary-light pt-3">
                    <div className="font-label-mono text-xs text-ink-muted">
                      <span>Due {formatDate(item.dueDate)} • {item.effort}m</span>
                    </div>

                    <button
                      onClick={() => handleConfirmTask(item)}
                      className="brass-button px-4 py-2 rounded-lg font-headline-md font-semibold text-xs uppercase flex items-center gap-1.5 shadow-md"
                    >
                      <CheckCircle size={14} />
                      <span>Commit to Ledger</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
