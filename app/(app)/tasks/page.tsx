"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import { Task, TaskCategory, TaskStatus } from "@/lib/types/task";
import {
  Layers,
  Plus,
  Filter,
  CheckCircle,
  Circle,
  Clock,
  Sparkles,
  Trash2,
  Play,
  Calendar,
  Tag,
  RefreshCw,
  Search,
  BookOpen,
  Terminal,
  Heart,
  Briefcase,
  User,
} from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default function TaskLedgerPage() {
  const {
    tasks,
    addTask,
    toggleTaskStatus,
    deleteTask,
    recalculatePriorities,
    isPrioritizing,
    setActiveFocusTask,
    isLoaded,
  } = useLondon();

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New task form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<TaskCategory>("academics");
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0]);
  const [effortMins, setEffortMins] = useState(45);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title,
      description,
      category,
      due_date: new Date(dueDate).toISOString(),
      effort_estimate_mins: effortMins,
      source: "manual",
      priority_score: 75.0,
      priority_reasoning: `Manual task scheduled for ${formatDate(dueDate)}.`,
      status: "todo",
    });

    setTitle("");
    setDescription("");
    setIsModalOpen(false);
  };

  const filteredTasks = tasks.filter((t) => {
    if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
    if (statusFilter === "todo" && t.status === "completed") return false;
    if (statusFilter === "completed" && t.status !== "completed") return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q)) ||
        t.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-6 relative z-10">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                Unified Registry
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// SINGLE SOURCE OF TRUTH</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">Captain's Task Ledger</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => recalculatePriorities()}
              disabled={isPrioritizing}
              className="px-4 py-2.5 rounded-lg bg-surface-card border border-primary-light text-brass-light hover:bg-primary-light transition-colors flex items-center gap-2 font-label-mono text-xs uppercase"
            >
              <RefreshCw size={14} className={isPrioritizing ? "animate-spin" : ""} />
              <span>{isPrioritizing ? "Evaluating..." : "Recalculate AI Priorities"}</span>
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="brass-button px-5 py-2.5 rounded-lg flex items-center gap-2 font-headline-md font-semibold text-sm shadow-lg tracking-wider uppercase"
            >
              <Plus size={16} />
              <span>New Entry</span>
            </button>
          </div>
        </header>

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-surface-card border border-primary-light p-4 rounded-2xl shadow-xl">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Sectors" },
              { id: "academics", label: "Academics" },
              { id: "code", label: "Code & Dev" },
              { id: "health", label: "Citadel Health" },
              { id: "applications", label: "Career Apps" },
              { id: "personal", label: "Personal" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-full font-label-mono text-xs uppercase transition-all ${
                  categoryFilter === cat.id
                    ? "bg-brass-dark text-ink-charcoal font-bold shadow-brass-glow"
                    : "bg-primary-dark border border-outline-variant/40 text-on-surface-variant hover:border-brass-dark"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Status and Search */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-primary-dark border border-outline-variant/60 rounded-lg px-3 py-1.5 text-xs text-on-surface font-label-mono uppercase focus:outline-none focus:border-brass-light"
            >
              <option value="all">All Statuses</option>
              <option value="todo">Pending Only</option>
              <option value="completed">Completed Only</option>
            </select>

            <div className="relative flex-1 sm:w-64">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search registry..."
                className="w-full bg-primary-dark border border-outline-variant/60 rounded-lg pl-9 pr-3 py-1.5 text-xs text-on-surface placeholder-ink-muted input-inset focus:outline-none focus:border-brass-light"
              />
            </div>
          </div>
        </div>

        {/* Task Cards Ledger Grid */}
        {filteredTasks.length === 0 ? (
          <div className="p-16 text-center bg-surface-card rounded-2xl border border-primary-light">
            <Layers size={48} className="text-brass-dark mx-auto mb-3 opacity-60" />
            <h3 className="font-headline-md text-2xl text-brass-light mb-1">No Entries Recorded</h3>
            <p className="font-body-md text-sm text-ink-muted mb-6">
              No matching tasks found in this sector.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="brass-button px-6 py-2.5 rounded-lg font-headline-md font-semibold text-sm inline-flex items-center gap-2"
            >
              <Plus size={16} />
              <span>Engrave First Task</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTasks.map((task) => {
              const isCompleted = task.status === "completed";
              return (
                <article
                  key={task.id}
                  className={`p-5 rounded-2xl border transition-all duration-300 card-lift flex flex-col justify-between shadow-lg relative overflow-hidden group ${
                    isCompleted
                      ? "bg-surface-card/60 border-primary-light/40 opacity-75"
                      : "bg-surface-card border-primary-light hover:border-brass-dark"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleTaskStatus(task.id)}
                          className="text-outline-variant hover:text-success-sage transition-colors"
                          title={isCompleted ? "Mark Pending" : "Mark Completed"}
                        >
                          {isCompleted ? (
                            <CheckCircle size={22} className="text-success-sage" />
                          ) : (
                            <Circle size={22} />
                          )}
                        </button>
                        <span
                          className={`font-label-mono text-[10px] px-2 py-0.5 rounded uppercase font-semibold border ${
                            task.category === "academics"
                              ? "bg-postal-blue/40 text-primary border-postal-blue"
                              : task.category === "code"
                              ? "bg-success-sage/20 text-success-sage border-success-sage/50"
                              : "bg-surface-container text-brass-light border-brass-dark/40"
                          }`}
                        >
                          {task.category}
                        </span>
                      </div>

                      {/* Priority Stamp Badge */}
                      <div className="text-right">
                        <span className="font-display-hero text-xl text-brass-light font-bold">
                          {Math.round(task.priority_score)}
                        </span>
                        <span className="block font-label-mono text-[8px] text-ink-muted uppercase">
                          AI Rank
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3
                        className={`font-headline-md text-lg font-semibold transition-colors ${
                          isCompleted ? "line-through text-ink-muted" : "text-on-surface group-hover:text-brass-light"
                        }`}
                      >
                        {task.title}
                      </h3>
                      {task.description && (
                        <p className="font-body-md text-xs text-on-surface-variant mt-1 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                    </div>

                    {/* AI Reasoning Callout */}
                    <div className="p-2.5 rounded-lg bg-primary-dark/80 border border-primary-light/60 font-accent-script text-sm text-on-tertiary-container">
                      "{task.priority_reasoning}"
                    </div>
                  </div>

                  {/* Footer Meta & Quick Actions */}
                  <div className="flex items-center justify-between border-t border-primary-light/60 pt-3 mt-4 text-xs font-label-mono text-ink-muted">
                    <div className="flex items-center gap-3">
                      <span>DUE: {formatDate(task.due_date)}</span>
                      <span>• {task.effort_estimate_mins} MIN</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href="/deck"
                        onClick={() => setActiveFocusTask(task)}
                        className="p-1.5 rounded-md bg-surface-container hover:bg-brass-dark hover:text-ink-charcoal transition-colors"
                        title="Focus on Deck"
                      >
                        <Play size={13} />
                      </Link>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-1.5 rounded-md hover:text-alert-rust transition-colors"
                        title="Delete Task"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Modal: New Task Registry */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-primary-dark border-2 border-brass-dark rounded-3xl p-6 sm:p-8 shadow-2xl relative card-lift animate-in fade-in zoom-in-95 duration-200">
              <h2 className="font-headline-md text-2xl text-brass-light mb-1">Engrave New Registry Entry</h2>
              <p className="font-body-md text-xs text-ink-muted mb-6">
                Objective will immediately synchronize across The Atlas, Deck, and priority engines.
              </p>

              <form onSubmit={handleCreateTask} className="space-y-4 font-body-md">
                <div>
                  <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                    Objective Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Implement Dijkstra's shortest path"
                    className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-4 py-2.5 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
                  />
                </div>

                <div>
                  <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                    Description & Specifications
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details or reference links..."
                    className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-4 py-2 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Realm Sector
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as TaskCategory)}
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2.5 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    >
                      <option value="academics">The Archipelago (Academics)</option>
                      <option value="code">The Forge (Code & Dev)</option>
                      <option value="health">The Citadel (Health & Slumber)</option>
                      <option value="applications">Career Applications</option>
                      <option value="personal">Sanctuary (Personal)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Target Due Date
                    </label>
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    >
                    </input>
                  </div>
                </div>

                <div>
                  <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                    Estimated Focus Effort: {effortMins} Minutes
                  </label>
                  <input
                    type="range"
                    min={15}
                    max={180}
                    step={15}
                    value={effortMins}
                    onChange={(e) => setEffortMins(parseInt(e.target.value))}
                    className="w-full accent-brass-light cursor-pointer"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-primary-light">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-sm text-on-surface-variant hover:text-on-surface"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="brass-button px-6 py-2 rounded-lg font-headline-md font-semibold text-sm tracking-wider uppercase shadow-lg"
                  >
                    Engrave Entry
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
