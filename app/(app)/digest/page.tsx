"use client";

import React, { useState, useRef } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import {
  Download,
  RotateCw,
  Sparkles,
  Calendar,
  CheckCircle,
  Flame,
  Clock,
  Send,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toPng } from "html-to-image";
import { toast } from "sonner";

export default function PostcardDigestPage() {
  const { digests, generateDailyDigest, isLoaded } = useLondon();
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const postcardRef = useRef<HTMLDivElement | null>(null);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const currentDigest = digests[currentIndex] || digests[0];

  const handleExportPNG = async () => {
    if (!postcardRef.current) return;
    try {
      toast.loading("Rendering high-resolution postcard...");
      const dataUrl = await toPng(postcardRef.current, { quality: 0.95 });
      const link = document.createElement("a");
      link.download = `london-postcard-${currentDigest.digest_date}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Postcard downloaded to your archive!");
    } catch (e) {
      toast.error("Failed to export image.");
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      generateDailyDigest();
      setCurrentIndex(0);
      setIsGenerating(false);
      toast.success("Evening telegram synthesized by London!");
    }, 1200);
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
                Daily Correspondence
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// 21:00 HRS SYNTHESIS</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">The Postcard Digest</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="brass-button px-5 py-2.5 rounded-lg flex items-center gap-2 font-headline-md font-semibold text-sm shadow-lg"
            >
              <Sparkles size={16} className={isGenerating ? "animate-spin" : ""} />
              <span>{isGenerating ? "Synthesizing..." : "Synthesize Evening Telegram"}</span>
            </button>
            <button
              onClick={handleExportPNG}
              className="px-4 py-2.5 rounded-lg bg-surface-card border border-primary-light text-brass-light hover:bg-primary-light transition-colors flex items-center gap-2"
              title="Download 300 DPI PNG"
            >
              <Download size={16} />
              <span className="hidden sm:inline font-label-mono text-xs uppercase">Save PNG</span>
            </button>
          </div>
        </header>

        {/* 3D Postcard Presentation Area */}
        <div className="flex flex-col items-center justify-center py-6">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-4 py-1.5 rounded-full bg-surface-card border border-brass-light/40 text-brass-light font-label-mono text-xs uppercase flex items-center gap-2 hover:bg-brass-dark hover:text-ink-charcoal transition-all shadow-md"
            >
              <RotateCw size={13} className={isFlipped ? "rotate-180 transition-transform" : ""} />
              <span>Flip Card ({isFlipped ? "Front Cover" : "Back Letter"})</span>
            </button>
          </div>

          {/* Double-Sided Postcard Container */}
          <div
            ref={postcardRef}
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full max-w-2xl min-h-[420px] rounded-2xl p-8 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] border-2 border-brass-dark cursor-pointer select-none transition-all duration-500 parchment-texture relative overflow-hidden card-lift"
          >
            {/* Airmail Border Styling */}
            <div className="absolute inset-0 pointer-events-none border-8 border-dashed border-postal-blue/20 rounded-2xl" />

            {!isFlipped ? (
              /* FRONT COVER: Vintage Postal Airmail Aesthetic */
              <div className="h-full flex flex-col justify-between relative z-10 text-ink-charcoal">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-label-mono text-[10px] text-on-tertiary-fixed-variant uppercase tracking-widest block">
                      LONDON CORRESPONDENCE // POSTAL DIVISION
                    </span>
                    <span className="font-label-mono text-xs text-ink-charcoal/70 font-semibold">
                      DATE: {currentDigest.digest_date}
                    </span>
                  </div>

                  {/* Stamp & Cancellation Mark */}
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-20 border-2 border-alert-rust p-1 flex flex-col items-center justify-center text-alert-rust rotate-2 shadow-sm bg-surface-parchment/60">
                      <span className="font-display-hero text-lg font-bold">1893</span>
                      <span className="font-label-mono text-[8px] uppercase tracking-wider">Air Mail</span>
                    </div>
                    <div className="w-16 h-16 cancellation-stamp">
                      <span className="font-label-mono text-[9px] text-postal-blue font-bold text-center leading-none">
                        LONDON<br />ORBIT
                      </span>
                    </div>
                  </div>
                </div>

                <div className="my-8 text-center max-w-lg mx-auto">
                  <h2 className="font-headline-lg text-2xl sm:text-3xl text-ink-charcoal font-bold leading-tight mb-3">
                    {currentDigest.headline}
                  </h2>
                  <p className="font-accent-script text-xl sm:text-2xl text-postal-blue leading-relaxed">
                    "{currentDigest.letter_body.slice(0, 120)}..."
                  </p>
                </div>

                <div className="flex justify-between items-end border-t border-ink-charcoal/20 pt-4 font-label-mono text-[11px] text-ink-charcoal/80">
                  <div className="flex gap-4">
                    <span>CLEARED: <strong>{currentDigest.metrics_summary.tasks_completed}</strong></span>
                    <span>FOCUS: <strong>{currentDigest.metrics_summary.focus_minutes} MIN</strong></span>
                    <span>STREAK: <strong>{currentDigest.metrics_summary.streak_days} DAYS</strong></span>
                  </div>
                  <span className="font-accent-script text-base text-postal-blue">Click to flip letter ↵</span>
                </div>
              </div>
            ) : (
              /* BACK LETTER: London's Handwritten Notes & Metrics */
              <div className="h-full flex flex-col justify-between relative z-10 text-ink-charcoal">
                <div className="flex justify-between items-center border-b border-ink-charcoal/15 pb-3">
                  <span className="font-headline-md text-lg text-ink-charcoal font-bold">From: London</span>
                  <div className="w-8 h-8 wax-seal">
                    <span className="font-display-hero text-xs text-white font-bold">L</span>
                  </div>
                </div>

                <div className="my-6">
                  <p className="font-accent-script text-2xl sm:text-3xl text-ink-charcoal leading-relaxed">
                    {currentDigest.letter_body}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 p-4 rounded-lg bg-surface-parchment/70 border border-ink-charcoal/20 text-center font-label-mono text-xs">
                  <div>
                    <span className="block text-ink-muted text-[10px] uppercase">Tasks Cleared</span>
                    <strong className="text-base text-success-sage font-bold">
                      {currentDigest.metrics_summary.tasks_completed}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-ink-muted text-[10px] uppercase">Focus Logged</span>
                    <strong className="text-base text-primary-dark font-bold">
                      {currentDigest.metrics_summary.focus_minutes}m
                    </strong>
                  </div>
                  <div>
                    <span className="block text-ink-muted text-[10px] uppercase">Current Streak</span>
                    <strong className="text-base text-alert-rust font-bold">
                      {currentDigest.metrics_summary.streak_days} Days
                    </strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Telegram Archive Stack Selector */}
        <section className="bg-surface-card border border-primary-light rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-primary-light pb-3">
            <h3 className="font-headline-md text-lg text-brass-light flex items-center gap-2">
              <Calendar size={18} /> Past 7 Telegrams & Weekly Retros
            </h3>
            <span className="font-label-mono text-xs text-ink-muted">{digests.length} Archived</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {digests.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsFlipped(false);
                }}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  currentIndex === idx
                    ? "bg-primary-light border-brass-light shadow-brass-glow scale-105"
                    : "bg-primary-dark border-primary-light hover:border-brass-dark"
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-label-mono text-[10px] uppercase text-brass-light">
                    {item.digest_date}
                  </span>
                  <span className="font-label-mono text-[10px] text-success-sage">
                    {item.metrics_summary.tasks_completed} Cleared
                  </span>
                </div>
                <h4 className="font-body-md font-semibold text-sm text-on-surface truncate">
                  {item.headline}
                </h4>
                <p className="font-accent-script text-sm text-on-tertiary-container mt-1 truncate">
                  "{item.letter_body}"
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
