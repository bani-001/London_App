"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import { Task, TaskCategory } from "@/lib/types/task";
import {
  Compass,
  MapPin,
  Play,
  CheckCircle,
  X,
  Sparkles,
  Layers,
  BookOpen,
  Terminal,
  Heart,
  User,
  Info,
  Calendar,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface RegionHub {
  id: TaskCategory;
  name: string;
  subtitle: string;
  icon: any;
  color: string;
  baseX: number; // percentage
  baseY: number; // percentage
}

const REGION_HUBS: RegionHub[] = [
  {
    id: "academics",
    name: "The Archipelago",
    subtitle: "University & Theory",
    icon: BookOpen,
    color: "#2B3A67",
    baseX: 28,
    baseY: 32,
  },
  {
    id: "code",
    name: "The Forge",
    subtitle: "Systems & Algorithms",
    icon: Terminal,
    color: "#3D6952",
    baseX: 72,
    baseY: 30,
  },
  {
    id: "health",
    name: "The Citadel",
    subtitle: "Apothecary & Slumber",
    icon: Heart,
    color: "#A63A2E",
    baseX: 30,
    baseY: 72,
  },
  {
    id: "personal",
    name: "Sanctuary",
    subtitle: "Expeditions & Rites",
    icon: Compass,
    color: "#B08D57",
    baseX: 70,
    baseY: 70,
  },
];

export default function AtlasMapPage() {
  const { tasks, toggleTaskStatus, setActiveFocusTask, isLoaded } = useLondon();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("all");

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  // Calculate task pin coordinates using deadline gravitation pull toward the center "Today" landmark (50%, 50%)
  const getTaskCoordinates = (task: Task, index: number) => {
    const hub = REGION_HUBS.find((h) => h.id === task.category) || REGION_HUBS[0];
    const centerX = 50;
    const centerY = 50;

    // Proximity factor based on priority & due date: higher priority pulls closer to center
    const pull = Math.min(0.65, (task.priority_score / 100) * 0.6);

    // Coordinate interpolation with small jitter to avoid overlap
    const jitterX = ((index % 3) - 1) * 4;
    const jitterY = (Math.floor(index / 3) - 1) * 4;

    const x = hub.baseX + (centerX - hub.baseX) * pull + jitterX;
    const y = hub.baseY + (centerY - hub.baseY) * pull + jitterY;

    return { x: Math.max(10, Math.min(90, x)), y: Math.max(12, Math.min(88, y)) };
  };

  const filteredTasks = tasks.filter((t) => {
    if (activeCategoryFilter === "all") return true;
    return t.category === activeCategoryFilter;
  });

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-6 relative z-10">
        {/* Header & Filter Controls */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                Cartographic World Map
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// GRAVITATIONAL PROXIMITY ENGINE</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">The Atlas</h1>
          </div>

          {/* Regional Territory Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategoryFilter("all")}
              className={`px-3.5 py-1.5 rounded-full font-label-mono text-xs uppercase transition-all ${
                activeCategoryFilter === "all"
                  ? "bg-brass-dark text-ink-charcoal font-bold shadow-brass-glow"
                  : "bg-surface-card border border-primary-light text-on-surface-variant hover:border-brass-dark"
              }`}
            >
              All Realms
            </button>
            {REGION_HUBS.map((hub) => (
              <button
                key={hub.id}
                onClick={() => setActiveCategoryFilter(hub.id)}
                className={`px-3.5 py-1.5 rounded-full font-label-mono text-xs uppercase transition-all flex items-center gap-1.5 ${
                  activeCategoryFilter === hub.id
                    ? "bg-brass-dark text-ink-charcoal font-bold shadow-brass-glow"
                    : "bg-surface-card border border-primary-light text-on-surface-variant hover:border-brass-dark"
                }`}
              >
                <hub.icon size={13} />
                <span>{hub.name}</span>
              </button>
            ))}
          </div>
        </header>

        {/* Interactive Parchment Map Canvas */}
        <div className="relative w-full h-[620px] rounded-3xl border-2 border-brass-dark/80 parchment-texture shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden card-lift">
          {/* Faint Cartographic Grid Lines */}
          <div className="absolute inset-0 pointer-events-none opacity-25">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                  <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#8A6D3B" strokeWidth="0.75" strokeDasharray="3,3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Concentric Orbital Range Circles around Center (50%, 50%) */}
              <circle cx="50%" cy="50%" r="90" fill="none" stroke="#2B3A67" strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />
              <circle cx="50%" cy="50%" r="180" fill="none" stroke="#2B3A67" strokeWidth="1" strokeDasharray="4,4" opacity="0.3" />
              <circle cx="50%" cy="50%" r="270" fill="none" stroke="#2B3A67" strokeWidth="1" strokeDasharray="4,4" opacity="0.2" />
            </svg>
          </div>

          {/* Center Compass Rose / "Today's Orbit" Beacon */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10">
            <div className="w-20 h-20 rounded-full border-2 border-brass-dark/60 bg-surface-parchment/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Compass size={40} className="text-brass-dark animate-spin-slow opacity-80" style={{ animationDuration: "30s" }} />
            </div>
            <span className="font-headline-md text-xs font-bold text-ink-charcoal uppercase tracking-widest mt-1">
              Today's Horizon
            </span>
          </div>

          {/* Regional Territory Labels */}
          {REGION_HUBS.map((hub) => (
            <div
              key={hub.id}
              className="absolute pointer-events-none text-center select-none"
              style={{
                left: `${hub.baseX}%`,
                top: `${hub.baseY}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="w-14 h-14 rounded-full border border-ink-charcoal/30 bg-surface-parchment/60 mx-auto flex items-center justify-center mb-1 shadow-sm">
                <hub.icon size={24} className="text-ink-charcoal opacity-70" />
              </div>
              <h3 className="font-headline-md text-sm sm:text-base font-bold text-ink-charcoal leading-none">
                {hub.name}
              </h3>
              <span className="font-accent-script text-xs sm:text-sm text-postal-blue">
                {hub.subtitle}
              </span>
            </div>
          ))}

          {/* Interactive Glowing Task Pins */}
          {filteredTasks.map((task, index) => {
            const coords = getTaskCoordinates(task, index);
            const isSelected = selectedTask?.id === task.id;
            const isCompleted = task.status === "completed";

            return (
              <div
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className="absolute z-20 cursor-pointer group"
                style={{
                  left: `${coords.x}%`,
                  top: `${coords.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Pin Beacon */}
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 shadow-xl ${
                    isCompleted
                      ? "bg-success-sage border-white text-white opacity-60"
                      : isSelected
                      ? "bg-alert-rust border-brass-light scale-125 shadow-rust-glow text-white"
                      : "bg-primary-dark border-brass-light text-brass-light hover:scale-110 group-hover:shadow-brass-glow"
                  }`}
                >
                  <MapPin size={15} />
                </div>

                {/* Hover Tooltip Preview */}
                <div className="absolute bottom-9 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 w-48 bg-primary-dark/95 border border-brass-light/80 p-2.5 rounded-lg shadow-2xl text-center z-30">
                  <span className="font-label-mono text-[9px] uppercase text-brass-light block">
                    Priority {Math.round(task.priority_score)} // {task.category}
                  </span>
                  <h4 className="font-headline-md text-xs text-on-surface font-semibold truncate">
                    {task.title}
                  </h4>
                  <p className="font-accent-script text-xs text-on-tertiary-container mt-0.5 truncate">
                    "{task.priority_reasoning}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Task Detail Slide-over Panel */}
        {selectedTask && (
          <div className="bg-surface-card border-2 border-brass-dark/80 rounded-2xl p-6 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 relative overflow-hidden card-lift">
            <button
              onClick={() => setSelectedTask(null)}
              className="absolute top-4 right-4 p-1 rounded-full text-on-surface-variant hover:text-brass-light"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase">
                    {selectedTask.category}
                  </span>
                  <span className="font-label-mono text-xs text-ink-muted">
                    Due {formatDate(selectedTask.due_date)} • {selectedTask.effort_estimate_mins} mins estimated
                  </span>
                </div>
                <h3 className="font-headline-md text-xl text-brass-light font-bold">
                  {selectedTask.title}
                </h3>
                {selectedTask.description && (
                  <p className="font-body-md text-sm text-on-surface-variant">
                    {selectedTask.description}
                  </p>
                )}
                <p className="font-accent-script text-lg text-on-tertiary-container pt-1">
                  London's Assessment: "{selectedTask.priority_reasoning}"
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => toggleTaskStatus(selectedTask.id)}
                  className={`px-4 py-2.5 rounded-lg font-label-mono text-xs uppercase font-semibold border flex items-center gap-2 ${
                    selectedTask.status === "completed"
                      ? "bg-success-sage/20 text-success-sage border-success-sage"
                      : "bg-surface-container border-primary-light text-on-surface hover:border-brass-dark"
                  }`}
                >
                  <CheckCircle size={15} />
                  <span>{selectedTask.status === "completed" ? "Completed" : "Mark Complete"}</span>
                </button>

                <Link
                  href="/deck"
                  onClick={() => setActiveFocusTask(selectedTask)}
                  className="brass-button px-5 py-2.5 rounded-lg font-headline-md font-semibold text-xs uppercase flex items-center gap-2 shadow-lg"
                >
                  <Play size={15} />
                  <span>Load into Turntable</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
