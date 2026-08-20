"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  Droplets,
  Moon,
  Flower2,
  Flame,
  Plus,
  Star,
  CheckSquare,
  Square,
  Edit,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

export default function CitadelPage() {
  const { todayHealth, updateHealth, incrementWater, isLoaded } = useLondon();
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [dailyLogText, setDailyLogText] = useState(todayHealth.notes || "Felt remarkably focused after morning focus session on the Deck.");
  const [meditationStamps, setMeditationStamps] = useState([true, true, false]);
  const [habits, setHabits] = useState([
    { id: "h1", label: "Read 10 pages in technical treatise", checked: true },
    { id: "h2", label: "Stretching & spinal mobility routine", checked: true },
    { id: "h3", label: "Zero screen illumination after dusk", checked: false },
    { id: "h4", label: "Apothecary herbal tea before sleep", checked: true },
  ]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, checked: !h.checked } : h))
    );
    toast.success("Minor rite recorded.");
  };

  const handleInscribeNote = (e: React.FormEvent) => {
    e.preventDefault();
    updateHealth({ notes: dailyLogText });
    toast.success("Log inscribed into Citadel parchment.");
    setIsNoteModalOpen(false);
  };

  // Water calculations
  const waterTarget = 8;
  const waterPercent = Math.min(100, Math.round((todayHealth.water_glasses / waterTarget) * 100));

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-8 relative z-10">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                Apothecary & Fortitude
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// THE CITADEL REALM</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">The Citadel Vitality</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-surface-card px-4 py-2 rounded-full border border-primary-light shadow-md">
              <Flame size={18} className="text-alert-rust animate-pulse" />
              <span className="font-label-mono text-xs text-brass-light">Day 42 Fortitude Streak</span>
            </div>
          </div>
        </header>

        {/* Vitality Gauges Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Gauges Bento */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Hydration Card */}
              <div className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-2xl card-lift flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4 font-headline-md text-xl text-brass-light">
                  <Droplets size={20} className="text-postal-blue" />
                  <span>Hydration Gauge</span>
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center my-2">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#111A2C" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#2B3A67"
                      strokeLinecap="round"
                      strokeWidth="8"
                      strokeDasharray="264"
                      strokeDashoffset={264 - (264 * waterPercent) / 100}
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display-hero text-3xl text-on-surface font-bold">
                      {todayHealth.water_glasses} / {waterTarget}
                    </span>
                    <span className="font-label-mono text-[10px] text-ink-muted uppercase">Glasses Logged</span>
                  </div>
                </div>

                <button
                  onClick={incrementWater}
                  className="mt-4 px-4 py-1.5 rounded-full border border-brass-light/60 text-brass-light font-label-mono text-xs uppercase hover:bg-brass-light hover:text-ink-charcoal transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Plus size={14} />
                  <span>Log Glass (8 oz)</span>
                </button>
              </div>

              {/* Slumber & Sleep Card */}
              <div className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-2xl card-lift flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4 font-headline-md text-xl text-brass-light">
                  <Moon size={20} className="text-brass-dark" />
                  <span>Slumber Rest</span>
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center my-2">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#111A2C" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#ccc6b8"
                      strokeLinecap="round"
                      strokeWidth="8"
                      strokeDasharray="264"
                      strokeDashoffset="45"
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display-hero text-3xl text-on-surface font-bold">
                      {todayHealth.sleep_hours}h
                    </span>
                    <span className="font-label-mono text-[10px] text-ink-muted uppercase">Target 8.0 hrs</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-brass-light mt-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={16}
                      className={s <= (todayHealth.sleep_quality || 4) ? "fill-brass-light text-brass-light" : "text-outline-variant"}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Centering Meditation & Stamps Bar */}
            <div className="bg-surface-card border border-primary-light rounded-3xl p-6 md:p-8 shadow-2xl card-lift flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full border border-success-sage flex items-center justify-center bg-primary-dark sunken-panel shrink-0">
                  <Sparkles size={26} className="text-success-sage" />
                </div>
                <div>
                  <h3 className="font-headline-md text-xl text-brass-light">Centering & Mindfulness</h3>
                  <p className="font-accent-script text-base text-on-primary-container">
                    20 minute target daily contemplation
                  </p>
                </div>
              </div>

              {/* Stamp Markers */}
              <div className="flex items-center gap-2">
                {meditationStamps.map((stamped, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      const updated = [...meditationStamps];
                      updated[idx] = !updated[idx];
                      setMeditationStamps(updated);
                      toast.success("Meditation stamp recorded.");
                    }}
                    className={`w-11 h-11 border-2 rounded-xl flex items-center justify-center cursor-pointer transition-all ${
                      stamped
                        ? "border-success-sage bg-success-sage/20 text-success-sage rotate-2 shadow-sm"
                        : "border-outline-variant text-outline-variant hover:border-brass-light"
                    }`}
                  >
                    <Flower2 size={18} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Daily Logbook & Minor Rites */}
          <div className="lg:col-span-4 space-y-6">
            {/* Daily Logbook Card */}
            <div className="parchment-texture border-2 border-brass-dark/70 rounded-3xl p-6 shadow-2xl card-lift text-ink-charcoal">
              <div className="flex justify-between items-center border-b border-ink-charcoal/15 pb-3 mb-4">
                <h3 className="font-headline-md text-lg font-bold">Daily Fortitude Log</h3>
                <span className="font-label-mono text-[10px] uppercase text-ink-charcoal/70">
                  {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              </div>

              <div className="font-accent-script text-xl leading-relaxed my-4 min-h-[90px]">
                "{todayHealth.notes || dailyLogText}"
              </div>

              <button
                onClick={() => setIsNoteModalOpen(true)}
                className="font-label-mono text-[10px] uppercase text-postal-blue font-bold border-b border-postal-blue hover:text-brass-dark transition-colors"
              >
                + Inscribe Observation
              </button>
            </div>

            {/* Minor Rites Micro-Habits Checklist */}
            <div className="bg-surface-card border border-primary-light rounded-3xl p-6 shadow-xl card-lift space-y-3">
              <h4 className="font-label-mono text-xs uppercase text-brass-light tracking-widest mb-2">
                Minor Rites & Disciplines
              </h4>

              <div className="space-y-2">
                {habits.map((habit) => (
                  <div
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-primary-dark border border-primary-light hover:border-brass-dark cursor-pointer transition-all"
                  >
                    {habit.checked ? (
                      <CheckSquare size={18} className="text-success-sage shrink-0" />
                    ) : (
                      <Square size={18} className="text-outline-variant shrink-0" />
                    )}
                    <span
                      className={`font-body-md text-xs transition-colors ${
                        habit.checked ? "line-through text-ink-muted" : "text-on-surface"
                      }`}
                    >
                      {habit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal: Inscribe Daily Note */}
        {isNoteModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-primary-dark border-2 border-brass-dark rounded-3xl p-6 sm:p-8 shadow-2xl relative card-lift animate-in fade-in zoom-in-95 duration-200">
              <h2 className="font-headline-md text-2xl text-brass-light mb-1">Inscribe Fortitude Log</h2>
              <p className="font-body-md text-xs text-ink-muted mb-4">
                Record subjective physical energy and concentration notes.
              </p>

              <form onSubmit={handleInscribeNote} className="space-y-4 font-body-md">
                <textarea
                  rows={4}
                  required
                  value={dailyLogText}
                  onChange={(e) => setDailyLogText(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl p-3 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
                />

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsNoteModalOpen(false)}
                    className="px-4 py-2 text-sm text-on-surface-variant hover:text-on-surface"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="brass-button px-6 py-2 rounded-lg font-headline-md font-semibold text-sm tracking-wider uppercase shadow-lg"
                  >
                    Inscribe Log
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
