"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  Flame,
  CheckCircle,
  Circle,
  Play,
  ArrowRight,
  Sparkles,
  Plus,
  Compass,
  Layers,
  BookOpen,
  Terminal,
  Clock,
  Droplets,
  Moon,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const {
    profile,
    tasks,
    toggleTaskStatus,
    todayHealth,
    courses,
    recalculatePriorities,
    isPrioritizing,
    nowPlaying,
    toggleSpotifyPlay,
    addTask,
    isLoaded,
  } = useLondon();

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [hasError, setHasError] = useState(false);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin mb-4" />
        <p className="font-accent-script text-xl text-brass-light">London is calibrating telemetry...</p>
      </div>
    );
  }

  const activeTasks = tasks.filter((t) => t.status !== "completed").sort((a, b) => b.priority_score - a.priority_score);
  const completedTasks = tasks.filter((t) => t.status === "completed");

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    addTask({
      title: newTaskTitle,
      category: "academics",
      due_date: new Date(Date.now() + 2 * 86400000).toISOString(),
      effort_estimate_mins: 45,
      source: "manual",
      priority_score: 80.0,
      priority_reasoning: "Manually engraved from Command Center dashboard.",
      status: "todo",
    });
    setNewTaskTitle("");
  };

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24">
      <TopNavbar />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-8 relative z-10">
        {/* Error State Banner if triggered */}
        {hasError && (
          <div className="p-4 rounded-xl bg-alert-rust/20 border border-alert-rust flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-alert-rust" size={20} />
              <p className="text-sm font-body-md">Telemetry feed temporarily lost sync with orbital satellites.</p>
            </div>
            <button
              onClick={() => setHasError(false)}
              className="px-3 py-1 bg-alert-rust text-white rounded text-xs font-label-mono uppercase"
            >
              Retry Sync
            </button>
          </div>
        )}

        {/* Hero Section: Enamel Plaque & Morning Telegram */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Enamel Plaque Streak Banner */}
          <div className="lg:col-span-8 bg-surface-card border border-primary-light rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-2xl card-lift flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brass-light/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-primary-light pb-4">
              <div className="flex items-center gap-3">
                {/* Brass Plaque Badge */}
                <div className="enamel-plaque px-3 py-1 rounded-md text-white font-label-mono text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Flame size={14} className="text-status-amber" />
                  <span>Command Center</span>
                </div>
                <span className="font-label-mono text-xs text-ink-muted">SECTOR 51.5074° N</span>
              </div>
              <div className="flex items-center gap-2 font-label-mono text-xs text-brass-light">
                <span className="w-2 h-2 rounded-full bg-success-sage animate-pulse" />
                <span>42-Day Streak Maintained</span>
              </div>
            </div>

            <div className="my-6">
              <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light leading-tight mb-2">
                Good day, {profile.display_name.split(" ")[0]}.
              </h1>
              <p className="font-accent-script text-xl md:text-2xl text-on-tertiary-container leading-relaxed">
                "three high-impact targets have moved to the top of your orbit. cue the turntable and let's clear the queue."
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 font-label-mono text-xs">
              <Link
                href="/deck"
                className="brass-button px-5 py-2.5 rounded-lg flex items-center gap-2 font-headline-md font-semibold text-sm"
              >
                <Play size={16} />
                <span>Start Deep Focus Session</span>
              </Link>
              <button
                onClick={() => recalculatePriorities()}
                disabled={isPrioritizing}
                className="px-4 py-2.5 rounded-lg bg-surface-container border border-primary-light text-brass-light hover:bg-primary-light transition-colors flex items-center gap-2"
              >
                <RefreshCw size={14} className={isPrioritizing ? "animate-spin" : ""} />
                <span>{isPrioritizing ? "Recalculating..." : "Recalculate Priorities"}</span>
              </button>
            </div>
          </div>

          {/* Mini-Deck Turntable Preview Card */}
          <div className="lg:col-span-4 bg-primary-container border-2 border-brass-dark/60 rounded-2xl p-6 shadow-2xl flex flex-col justify-between card-lift relative overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-headline-md text-lg text-brass-light flex items-center gap-2">
                <Sparkles size={16} /> Focus Turntable
              </h3>
              <Link href="/deck" className="font-label-mono text-xs text-brass-dark hover:text-brass-light flex items-center gap-1">
                Expand <ArrowRight size={13} />
              </Link>
            </div>

            {/* Vinyl Record Visual */}
            <div className="relative w-44 h-44 mx-auto my-2 flex items-center justify-center">
              <div
                className="w-full h-full rounded-full bg-[#0d121c] border-4 border-surface-container-highest shadow-2xl vinyl-grooves flex items-center justify-center relative cursor-pointer overflow-hidden group"
                style={{
                  transform: nowPlaying.isPlaying ? "rotate(360deg)" : "rotate(0deg)",
                  transition: nowPlaying.isPlaying ? "transform 10s linear infinite" : "transform 0.5s ease-out",
                }}
                onClick={toggleSpotifyPlay}
              >
                {/* Vinyl Texture Image from Design Export */}
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcETz69thOb059bxAidF8euwkqZpa5uGBZhbPMToY-lXWy_X6JMShZUxiN7lecZNumLy4uXU6KWFpGZYZpJ9LoDDGGmTeDWNpU0cnpmDhq3uyBKrOsBn_b5COVC-gc8nw7lJb6dpTFgLdj6DuNjhi7xaxkxrxqrg5FBnqrYESMk2hetSNKmeZPJTBDXe_EWcECh_LSjrbIj2QQGnwkKjo0YRsayg9NUvKd1QHRor_3vWQ7iyKAhYdaAhJ5RWk_cx5VMQ"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover scale-[1.3] opacity-90 pointer-events-none"
                />
                <div className="absolute inset-0 rounded-full vinyl-grooves opacity-60 pointer-events-none" />
                <div className="absolute inset-0 bg-groove-teal/30 rounded-full mix-blend-color pointer-events-none" />

                {/* Center Label (Spotify Art) */}
                <div className="relative w-16 h-16 rounded-full border-2 border-brass-light overflow-hidden shadow-inner flex items-center justify-center bg-primary-dark z-10">
                  <img
                    src={nowPlaying.albumArt || "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80"}
                    alt=""
                    className="w-full h-full object-cover mix-blend-multiply opacity-90"
                  />
                </div>

                {/* Spindle Brass Pin */}
                <div className="absolute w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-brass-dark to-brass-light border border-black shadow-lg z-20" />
              </div>
            </div>

            <div className="text-center pt-2">
              <h4 className="font-body-md font-semibold text-sm text-on-surface truncate">{nowPlaying.title}</h4>
              <p className="font-label-mono text-[11px] text-ink-muted">{nowPlaying.artist}</p>
            </div>
          </div>
        </section>

        {/* Quick Task Engrave Bar */}
        <form onSubmit={handleQuickAdd} className="bg-surface-container-high rounded-full p-2 pl-6 flex items-center border border-primary-light shadow-xl">
          <Plus size={18} className="text-brass-light mr-3 shrink-0" />
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Engrave a new priority objective... (Press Enter to log)"
            className="flex-grow bg-transparent border-none text-on-surface placeholder-ink-muted text-sm focus:outline-none font-body-md"
          />
          <button
            type="submit"
            className="brass-button px-5 py-2 rounded-full font-label-mono text-xs uppercase font-semibold tracking-wider ml-2 shrink-0"
          >
            Engrave
          </button>
        </form>

        {/* Main Grid: Orbital Tasks & Telemetry Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Orbital Priority Ledger */}
          <section className="lg:col-span-8 space-y-4">
            <div className="flex justify-between items-center border-b border-primary-light pb-3">
              <div className="flex items-center gap-3">
                <Layers size={20} className="text-brass-light" />
                <h2 className="font-headline-md text-2xl text-on-surface">Orbital Priority Queue</h2>
              </div>
              <Link href="/tasks" className="font-label-mono text-xs text-brass-light hover:underline flex items-center gap-1">
                Full Ledger ({tasks.length}) <ArrowRight size={13} />
              </Link>
            </div>

            {/* Empty State */}
            {activeTasks.length === 0 ? (
              <div className="p-12 text-center bg-surface-card rounded-2xl border border-primary-light">
                <CheckCircle size={40} className="text-success-sage mx-auto mb-3 opacity-80" />
                <h3 className="font-headline-md text-xl text-brass-light mb-1">Queue Cleared</h3>
                <p className="font-body-md text-sm text-ink-muted mb-4">No pending objectives in your immediate orbit.</p>
                <Link href="/tasks" className="brass-button px-4 py-2 rounded font-label-mono text-xs uppercase font-semibold inline-block">
                  View Full Archive
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {activeTasks.slice(0, 4).map((task) => (
                  <article
                    key={task.id}
                    className="p-5 rounded-xl bg-surface-card border border-primary-light hover:border-brass-dark transition-all card-lift flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg group relative overflow-hidden"
                  >
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => toggleTaskStatus(task.id)}
                        className="text-outline-variant hover:text-success-sage mt-1 transition-colors"
                        title="Mark Complete"
                      >
                        <Circle size={20} />
                      </button>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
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
                          <span className="font-label-mono text-xs text-ink-muted">
                            Due {formatDate(task.due_date)}
                          </span>
                        </div>
                        <h3 className="font-headline-md text-lg text-on-surface font-semibold group-hover:text-brass-light transition-colors">
                          {task.title}
                        </h3>
                        <p className="font-accent-script text-base text-on-tertiary-container mt-1">
                          "{task.priority_reasoning}"
                        </p>
                      </div>
                    </div>

                    {/* Priority Score Stamp */}
                    <div className="flex items-center gap-4 self-end md:self-center shrink-0">
                      <div className="text-right">
                        <span className="font-display-hero text-2xl text-brass-light font-bold">
                          {Math.round(task.priority_score)}
                        </span>
                        <span className="block font-label-mono text-[9px] text-ink-muted uppercase">
                          Priority Index
                        </span>
                      </div>
                      <Link
                        href="/deck"
                        className="brass-button p-2.5 rounded-lg flex items-center justify-center"
                        title="Load into Turntable"
                      >
                        <Play size={16} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Right Column: Telemetry Hub & Vitality */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Academic Standing Widget */}
            <div className="bg-surface-card border border-primary-light rounded-2xl p-6 shadow-xl card-lift">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen size={18} className="text-brass-light" />
                  <h3 className="font-headline-md text-lg text-brass-light">The Archipelago</h3>
                </div>
                <Link href="/academics" className="font-label-mono text-xs text-ink-muted hover:text-brass-light">
                  View All
                </Link>
              </div>

              <div className="space-y-3">
                {courses.map((course) => (
                  <div key={course.id} className="flex justify-between items-center p-3 rounded-lg bg-primary-dark sunken-panel">
                    <div>
                      <h4 className="font-label-mono text-xs font-semibold text-on-surface">{course.course_code}</h4>
                      <p className="text-[11px] text-ink-muted truncate max-w-[150px]">{course.course_name}</p>
                    </div>
                    <span className="font-headline-md text-base text-success-sage font-bold">
                      {course.current_grade?.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Health & Vitality Gauges */}
            <div className="bg-surface-card border border-primary-light rounded-2xl p-6 shadow-xl card-lift">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Compass size={18} className="text-brass-light" />
                  <h3 className="font-headline-md text-lg text-brass-light">The Citadel Vitality</h3>
                </div>
                <Link href="/citadel" className="font-label-mono text-xs text-ink-muted hover:text-brass-light">
                  Log Habits
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 rounded-xl bg-primary-dark sunken-panel">
                  <Droplets size={22} className="text-postal-blue mx-auto mb-1" />
                  <span className="font-display-hero text-2xl text-on-surface font-bold">
                    {todayHealth.water_glasses}/8
                  </span>
                  <span className="block font-label-mono text-[10px] text-ink-muted uppercase">Hydration (Glasses)</span>
                </div>
                <div className="p-4 rounded-xl bg-primary-dark sunken-panel">
                  <Moon size={22} className="text-brass-dark mx-auto mb-1" />
                  <span className="font-display-hero text-2xl text-on-surface font-bold">
                    {todayHealth.sleep_hours}h
                  </span>
                  <span className="block font-label-mono text-[10px] text-ink-muted uppercase">Slumber Logged</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
