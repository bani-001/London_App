"use client";

import React, { useState, useEffect, useRef } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Volume2,
  Headphones,
  CheckCircle2,
  Flame,
  Radio,
  Sliders,
  SkipForward,
  Layers,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function DeepWorkDeckPage() {
  const {
    tasks,
    activeFocusTask,
    setActiveFocusTask,
    logStudySession,
    nowPlaying,
    toggleSpotifyPlay,
    skipSpotifyTrack,
    isLoaded,
  } = useLondon();

  // Timer states
  const [selectedDurationMins, setSelectedDurationMins] = useState(25);
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [interruptCount, setInterruptCount] = useState(0);
  const [soundscape, setSoundscape] = useState("Lo-Fi Cartography");

  // Vinyl record turntable visual states
  const [rotationDeg, setRotationDeg] = useState(0);
  const animationFrameRef = useRef<number | null>(null);

  // Set initial time when duration preset is picked
  const handleDurationChange = (mins: number) => {
    if (isRunning) return;
    setSelectedDurationMins(mins);
    setSecondsRemaining(mins * 60);
  };

  // Timer countdown loop
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    } else if (secondsRemaining === 0 && isRunning) {
      setIsRunning(false);
      // Log completed study session
      logStudySession({
        task_id: activeFocusTask?.id,
        duration_seconds: selectedDurationMins * 60,
        target_duration_seconds: selectedDurationMins * 60,
        started_at: new Date(Date.now() - selectedDurationMins * 60000).toISOString(),
        ended_at: new Date().toISOString(),
        interrupted_count: interruptCount,
      });

      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#1B2740", "#A63A2E", "#3D6952"],
      });
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, secondsRemaining, selectedDurationMins, activeFocusTask, interruptCount, logStudySession]);

  // Vinyl rotation animation
  useEffect(() => {
    if (isRunning) {
      const rotateLoop = () => {
        setRotationDeg((prev) => (prev + 0.8) % 360);
        animationFrameRef.current = requestAnimationFrame(rotateLoop);
      };
      animationFrameRef.current = requestAnimationFrame(rotateLoop);
    } else {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    }
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isRunning]);

  // Tonearm calculated angle: theta_start = -24deg, theta_end = 12deg
  const totalSeconds = selectedDurationMins * 60;
  const elapsedSeconds = totalSeconds - secondsRemaining;
  const progressRatio = totalSeconds > 0 ? elapsedSeconds / totalSeconds : 0;
  const tonearmAngle = isRunning ? -24 + progressRatio * 36 : -38;

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-8 relative z-10">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                Tactile Focus Deck
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// 33⅓ RPM PRECISION ENGINE</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">The Deep Work Deck</h1>
          </div>

          <div className="flex items-center gap-2 bg-surface-card px-4 py-2 rounded-full border border-primary-light">
            <span className={`w-2.5 h-2.5 rounded-full ${isRunning ? "bg-success-sage animate-pulse" : "bg-status-amber"}`} />
            <span className="font-label-mono text-xs text-on-surface">
              {isRunning ? "Turntable Spinning" : "Needle Cued — Standby"}
            </span>
          </div>
        </header>

        {/* Main Turntable & Control Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 3D Vinyl Turntable Unit */}
          <div className="lg:col-span-8 bg-surface-card border-2 border-brass-dark/70 rounded-3xl p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden card-lift flex flex-col items-center justify-center min-h-[520px]">
            {/* Turntable Platter Deck Base */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] rounded-full bg-primary-dark border-8 border-brass-dark/40 shadow-[inset_0_4px_12px_rgba(0,0,0,0.8)] flex items-center justify-center p-4">
              {/* Vinyl Grooves Platter */}
              <div
                className="w-full h-full rounded-full bg-[#0d121c] border-4 border-surface-container-highest shadow-2xl vinyl-grooves flex items-center justify-center relative cursor-pointer overflow-hidden"
                style={{ transform: `rotate(${rotationDeg}deg)` }}
                onClick={() => setIsRunning(!isRunning)}
              >
                {/* Vinyl Texture Image from Design Export */}
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcETz69thOb059bxAidF8euwkqZpa5uGBZhbPMToY-lXWy_X6JMShZUxiN7lecZNumLy4uXU6KWFpGZYZpJ9LoDDGGmTeDWNpU0cnpmDhq3uyBKrOsBn_b5COVC-gc8nw7lJb6dpTFgLdj6DuNjhi7xaxkxrxqrg5FBnqrYESMk2hetSNKmeZPJTBDXe_EWcECh_LSjrbIj2QQGnwkKjo0YRsayg9NUvKd1QHRor_3vWQ7iyKAhYdaAhJ5RWk_cx5VMQ"
                  alt="Vinyl Platter Texture"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.3] opacity-90 pointer-events-none"
                />
                <div className="absolute inset-0 rounded-full vinyl-grooves opacity-60 pointer-events-none" />
                <div className="absolute inset-0 bg-groove-teal/30 rounded-full mix-blend-color pointer-events-none" />

                {/* Center Vinyl Label / Spotify Album Spindle */}
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-brass-light overflow-hidden shadow-inner flex items-center justify-center bg-primary-dark z-10">
                  <img
                    src={nowPlaying.albumArt}
                    alt="Turntable Center Label"
                    className="w-full h-full object-cover mix-blend-multiply opacity-90"
                  />
                </div>

                {/* Spindle Brass Pin */}
                <div className="absolute w-5 h-5 rounded-full bg-gradient-to-tr from-brass-dark to-brass-light border border-black shadow-lg z-20" />
              </div>

              {/* Physical Tonearm Mechanical Graphic */}
              <div
                className="absolute top-2 right-2 w-28 h-64 pointer-events-none transition-transform duration-700 ease-out origin-top-right"
                style={{ transform: `rotate(${tonearmAngle}deg)` }}
              >
                {/* Tonearm Base Pivot */}
                <div className="absolute top-0 right-4 w-12 h-12 rounded-full bg-brass-dark border-2 border-brass-light shadow-xl" />
                {/* Chrome Rod */}
                <div className="absolute top-6 right-9 w-2 h-44 bg-gradient-to-r from-gray-300 via-white to-gray-400 rounded-full shadow-md" />
                {/* Needle Cartridge Head */}
                <div className="absolute bottom-10 right-7 w-6 h-10 bg-alert-rust rounded-sm border border-brass-light shadow-lg flex items-center justify-center">
                  <div className="w-1 h-3 bg-brass-light" />
                </div>
              </div>
            </div>

            {/* Live Timer Readout */}
            <div className="mt-8 text-center">
              <span className="font-display-hero text-6xl sm:text-7xl md:text-8xl text-brass-light tracking-tight font-bold drop-shadow-md">
                {formatTimer(secondsRemaining)}
              </span>
              <p className="font-accent-script text-xl text-on-tertiary-container mt-1">
                {activeFocusTask ? `Target: ${activeFocusTask.title}` : "General Focus Session"}
              </p>
            </div>

            {/* Transport Action Controls */}
            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="brass-button px-8 py-3.5 rounded-full font-headline-md font-semibold text-lg flex items-center gap-3 shadow-2xl tracking-wider uppercase"
              >
                {isRunning ? (
                  <>
                    <Pause size={20} />
                    <span>Pause Needle</span>
                  </>
                ) : (
                  <>
                    <Play size={20} />
                    <span>Cue Needle (Start)</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsRemaining(selectedDurationMins * 60);
                }}
                className="p-3.5 rounded-full bg-surface-container border border-primary-light text-brass-light hover:bg-primary-light transition-colors"
                title="Reset Needle"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </div>

          {/* Right Console: Objective & Session Telemetry */}
          <div className="lg:col-span-4 space-y-6">
            {/* Focus Duration Presets */}
            <div className="bg-surface-card border border-primary-light rounded-2xl p-6 shadow-xl card-lift">
              <h3 className="font-headline-md text-lg text-brass-light mb-4 flex items-center gap-2">
                <Sliders size={18} /> Focus Blocks
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { mins: 25, label: "Pomodoro", sub: "25 min" },
                  { mins: 50, label: "Deep Block", sub: "50 min" },
                  { mins: 90, label: "Ultradian", sub: "90 min" },
                ].map((preset) => (
                  <button
                    key={preset.mins}
                    onClick={() => handleDurationChange(preset.mins)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      selectedDurationMins === preset.mins
                        ? "bg-brass-dark text-ink-charcoal border-brass-light font-bold shadow-brass-glow scale-105"
                        : "bg-primary-dark border-primary-light text-on-surface-variant hover:border-brass-dark"
                    }`}
                  >
                    <span className="block font-headline-md text-sm leading-tight">{preset.label}</span>
                    <span className="font-label-mono text-[10px] opacity-80">{preset.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Active Task Selector */}
            <div className="bg-surface-card border border-primary-light rounded-2xl p-6 shadow-xl card-lift">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-headline-md text-lg text-brass-light flex items-center gap-2">
                  <Layers size={18} /> Active Target
                </h3>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {tasks
                  .filter((t) => t.status !== "completed")
                  .map((t) => (
                    <div
                      key={t.id}
                      onClick={() => setActiveFocusTask(t)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                        activeFocusTask?.id === t.id
                          ? "bg-primary-light border-brass-light text-on-surface shadow-md"
                          : "bg-primary-dark/80 border-primary-light text-on-surface-variant hover:bg-primary-light/50"
                      }`}
                    >
                      <span className="font-label-mono text-[10px] uppercase text-brass-light block">
                        Priority {Math.round(t.priority_score)}
                      </span>
                      <h4 className="font-body-md text-sm font-semibold truncate">{t.title}</h4>
                    </div>
                  ))}
              </div>
            </div>

            {/* Spotify Audio Integration Console */}
            <div className="bg-surface-card border border-primary-light rounded-2xl p-6 shadow-xl card-lift space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Headphones size={18} className="text-success-sage" />
                  <h3 className="font-headline-md text-lg text-brass-light">Soundscape</h3>
                </div>
                <span className="font-label-mono text-[10px] text-success-sage bg-success-sage/20 px-2 py-0.5 rounded border border-success-sage/40">
                  Spotify Active
                </span>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-primary-dark sunken-panel">
                <img
                  src={nowPlaying.albumArt}
                  alt="Track art"
                  className="w-12 h-12 rounded-lg object-cover border border-brass-light/40"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-body-md text-xs font-semibold text-on-surface truncate">
                    {nowPlaying.title}
                  </h4>
                  <p className="font-label-mono text-[11px] text-ink-muted">{nowPlaying.artist}</p>
                </div>
                <div className="flex items-center gap-2 text-brass-light">
                  <button onClick={toggleSpotifyPlay} className="p-1 hover:scale-110">
                    {nowPlaying.isPlaying ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                  <button onClick={skipSpotifyTrack} className="p-1 hover:scale-110">
                    <SkipForward size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
