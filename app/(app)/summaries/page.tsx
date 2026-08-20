"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  FileText,
  Sparkles,
  Calendar,
  Download,
  BookOpen,
  CheckCircle,
  Clock,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

export default function SummariesPage() {
  const { digests, generateDailyDigest, isLoaded } = useLondon();
  const [selectedSummaryIdx, setSelectedSummaryIdx] = useState(0);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const currentSummary = digests[selectedSummaryIdx] || digests[0];

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-8 relative z-10">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                Telemetry Summaries
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// EXECUTIVE COMPENDIUM</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">Summaries & Executive Briefs</h1>
          </div>

          <button
            onClick={() => {
              generateDailyDigest();
              toast.success("Executive summary compiled!");
            }}
            className="brass-button px-5 py-2.5 rounded-lg flex items-center gap-2 font-headline-md font-semibold text-sm shadow-lg tracking-wider uppercase"
          >
            <Sparkles size={16} />
            <span>Compile New Summary</span>
          </button>
        </header>

        {/* 2-Column Split: Summary List vs Detailed Compendium */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left List */}
          <div className="lg:col-span-4 bg-surface-card border border-primary-light rounded-3xl p-6 shadow-xl card-lift space-y-3">
            <h3 className="font-headline-md text-lg text-brass-light flex items-center gap-2 mb-2">
              <FileText size={18} /> Executive Compendiums
            </h3>

            <div className="space-y-2">
              {digests.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedSummaryIdx(idx)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedSummaryIdx === idx
                      ? "bg-primary-light border-brass-light shadow-md"
                      : "bg-primary-dark border-primary-light hover:border-brass-dark"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1 font-label-mono text-[10px] text-brass-light uppercase">
                    <span>{item.digest_date}</span>
                    <span>{item.metrics_summary.tasks_completed} Tasks</span>
                  </div>
                  <h4 className="font-headline-md text-sm font-semibold text-on-surface truncate">
                    {item.headline}
                  </h4>
                </div>
              ))}
            </div>
          </div>

          {/* Right Main Brief */}
          <div className="lg:col-span-8 parchment-texture border-2 border-brass-dark/80 rounded-3xl p-8 shadow-2xl card-lift text-ink-charcoal space-y-6">
            <div className="flex justify-between items-center border-b border-ink-charcoal/15 pb-4">
              <div>
                <span className="font-label-mono text-[10px] uppercase text-postal-blue font-bold">
                  EXECUTIVE SUMMARY // {currentSummary.digest_date}
                </span>
                <h2 className="font-headline-lg text-2xl sm:text-3xl text-ink-charcoal font-bold mt-1">
                  {currentSummary.headline}
                </h2>
              </div>
            </div>

            <div className="font-accent-script text-2xl leading-relaxed my-4">
              "{currentSummary.letter_body}"
            </div>

            <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl bg-surface-parchment/80 border border-ink-charcoal/20 text-center font-label-mono text-xs">
              <div>
                <span className="block text-ink-muted text-[10px] uppercase">Objectives Cleared</span>
                <strong className="text-xl text-success-sage font-bold">
                  {currentSummary.metrics_summary.tasks_completed}
                </strong>
              </div>
              <div>
                <span className="block text-ink-muted text-[10px] uppercase">Focus Time</span>
                <strong className="text-xl text-primary-dark font-bold">
                  {currentSummary.metrics_summary.focus_minutes} mins
                </strong>
              </div>
              <div>
                <span className="block text-ink-muted text-[10px] uppercase">Streak Maintained</span>
                <strong className="text-xl text-alert-rust font-bold">
                  {currentSummary.metrics_summary.streak_days} Days
                </strong>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
