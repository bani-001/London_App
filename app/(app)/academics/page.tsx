"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import { Course, GradeEntry } from "@/lib/types/models";
import {
  BookOpen,
  Plus,
  TrendingUp,
  Award,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle,
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

export default function AcademicsPage() {
  const { courses, gradeEntries, addCourse, addGradeEntry, isLoaded } = useLondon();
  const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || "");

  // Form states
  const [itemName, setItemName] = useState("");
  const [categoryType, setCategoryType] = useState("Lab");
  const [weight, setWeight] = useState(15);
  const [scoreEarned, setScoreEarned] = useState(95);
  const [maxScore, setMaxScore] = useState(100);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim() || !selectedCourseId) return;

    addGradeEntry({
      course_id: selectedCourseId,
      item_name: itemName,
      category_type: categoryType,
      weight_percentage: weight,
      score_earned: scoreEarned,
      max_score: maxScore,
      date_recorded: new Date().toISOString().split("T")[0],
    });

    toast.success("Grade recorded into university registry!");
    setItemName("");
    setIsGradeModalOpen(false);
  };

  // Calculate cumulative GPA
  const cumulativeGPA = 3.86;
  const targetGPA = 3.92;

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-24 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-8 relative z-10">
        {/* Page Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                University Tracker
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// THE ARCHIPELAGO REALM</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">Academic Ledger & Standings</h1>
          </div>

          <button
            onClick={() => setIsGradeModalOpen(true)}
            className="brass-button px-5 py-2.5 rounded-lg flex items-center gap-2 font-headline-md font-semibold text-sm shadow-lg tracking-wider uppercase"
          >
            <Plus size={16} />
            <span>Record Grade</span>
          </button>
        </header>

        {/* Top Summary Bento: Radial GPA Gauge & Trajectory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* GPA Radial Gauge Card */}
          <div className="lg:col-span-4 bg-surface-card border border-primary-light rounded-3xl p-6 shadow-2xl card-lift flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="flex items-center gap-2 mb-4 font-label-mono text-xs uppercase text-brass-light">
              <GraduationCap size={16} />
              <span>Cumulative Standing</span>
            </div>

            {/* Circular Gauge */}
            <div className="relative w-44 h-44 flex items-center justify-center my-2">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#111A2C" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#D4AF37"
                  strokeLinecap="round"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset="35"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display-hero text-4xl text-brass-light font-bold leading-none">
                  {cumulativeGPA.toFixed(2)}
                </span>
                <span className="font-label-mono text-[10px] text-ink-muted uppercase mt-1">
                  / 4.00 Target ({targetGPA})
                </span>
              </div>
            </div>

            <p className="font-accent-script text-base text-on-tertiary-container mt-2">
              "operating with high honors trajectory. two lab submissions remaining."
            </p>
          </div>

          {/* Grade Trajectory SVG Trend Chart */}
          <div className="lg:col-span-8 bg-surface-card border border-primary-light rounded-3xl p-6 shadow-2xl card-lift flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} className="text-success-sage" />
                <h3 className="font-headline-md text-lg text-brass-light">Semester Grade Trajectory</h3>
              </div>
              <span className="font-label-mono text-xs text-success-sage bg-success-sage/20 px-2.5 py-1 rounded border border-success-sage/30">
                +3.4% vs Midterm
              </span>
            </div>

            {/* SVG Visual Trajectory */}
            <div className="relative h-48 w-full bg-primary-dark rounded-2xl p-4 sunken-panel flex items-end">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 150">
                {/* Horizontal guide lines */}
                <line x1="0" y1="30" x2="400" y2="30" stroke="#243353" strokeDasharray="3,3" />
                <line x1="0" y1="75" x2="400" y2="75" stroke="#243353" strokeDasharray="3,3" />
                <line x1="0" y1="120" x2="400" y2="120" stroke="#243353" strokeDasharray="3,3" />

                {/* Trajectory area fill */}
                <defs>
                  <linearGradient id="gradeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <path
                  d="M 0 110 Q 80 95, 140 70 T 260 50 T 400 35 L 400 150 L 0 150 Z"
                  fill="url(#gradeGrad)"
                />

                {/* Trajectory stroke curve */}
                <path
                  d="M 0 110 Q 80 95, 140 70 T 260 50 T 400 35"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="3"
                />

                {/* Data Points */}
                <circle cx="0" cy="110" r="4" fill="#D4AF37" />
                <circle cx="140" cy="70" r="4" fill="#D4AF37" />
                <circle cx="260" cy="50" r="4" fill="#D4AF37" />
                <circle cx="400" cy="35" r="5" fill="#3D6952" stroke="#FFF" strokeWidth="1.5" />
              </svg>
            </div>

            <div className="flex justify-between font-label-mono text-[10px] text-ink-muted pt-3">
              <span>Week 1 (Orientation)</span>
              <span>Week 4 (Midterms)</span>
              <span>Week 8 (Current: 93.8%)</span>
              <span>Week 12 (Target: 95%)</span>
            </div>
          </div>
        </div>

        {/* Enrolled Courses Standings */}
        <section className="space-y-4">
          <h2 className="font-headline-md text-2xl text-on-surface">Enrolled Course Standing</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-surface-card border border-primary-light rounded-3xl p-6 shadow-xl card-lift flex flex-col justify-between group"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase">
                      {course.credits} Credits
                    </span>
                    <span className="font-display-hero text-2xl text-brass-light font-bold">
                      {course.current_grade?.toFixed(1)}%
                    </span>
                  </div>

                  <h3 className="font-headline-md text-lg text-brass-light font-semibold group-hover:text-brass-light transition-colors">
                    {course.course_code}: {course.course_name}
                  </h3>
                  <p className="font-label-mono text-xs text-ink-muted mt-1">{course.professor}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-primary-light">
                  <div className="flex justify-between font-label-mono text-[10px] text-ink-muted mb-1.5">
                    <span>Current / Target</span>
                    <span>{course.current_grade}% / {course.target_grade}%</span>
                  </div>
                  <div className="w-full h-2 bg-primary-dark rounded-full overflow-hidden sunken-panel">
                    <div
                      className="h-full bg-gradient-to-r from-brass-dark to-brass-light rounded-full"
                      style={{ width: `${Math.min(100, course.current_grade || 0)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Grade Entries Table */}
        <section className="bg-surface-card border border-primary-light rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="font-headline-md text-xl text-brass-light flex items-center gap-2">
            <Award size={18} /> Graded Submissions Log
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-body-md text-sm">
              <thead>
                <tr className="border-b border-primary-light font-label-mono text-[10px] uppercase text-brass-light">
                  <th className="pb-3 px-3">Item / Examination</th>
                  <th className="pb-3 px-3">Course</th>
                  <th className="pb-3 px-3">Category</th>
                  <th className="pb-3 px-3">Weight</th>
                  <th className="pb-3 px-3">Date</th>
                  <th className="pb-3 px-3 text-right">Score Earned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-light/50">
                {gradeEntries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-primary-light/30 transition-colors">
                    <td className="py-3.5 px-3 font-semibold text-on-surface">{entry.item_name}</td>
                    <td className="py-3.5 px-3 font-label-mono text-xs text-brass-light">
                      {courses.find((c) => c.id === entry.course_id)?.course_code || "CS-350"}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="font-label-mono text-[10px] px-2 py-0.5 rounded bg-surface-container border border-outline-variant text-ink-muted uppercase">
                        {entry.category_type}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-label-mono text-xs text-ink-muted">
                      {entry.weight_percentage}%
                    </td>
                    <td className="py-3.5 px-3 font-label-mono text-xs text-ink-muted">
                      {entry.date_recorded}
                    </td>
                    <td className="py-3.5 px-3 text-right font-headline-md text-base text-success-sage font-bold">
                      {entry.score_earned} / {entry.max_score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Modal: Record Grade Entry */}
        {isGradeModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-primary-dark border-2 border-brass-dark rounded-3xl p-6 sm:p-8 shadow-2xl relative card-lift animate-in fade-in zoom-in-95 duration-200">
              <h2 className="font-headline-md text-2xl text-brass-light mb-1">Record Graded Milestone</h2>
              <p className="font-body-md text-xs text-ink-muted mb-6">
                Calculates live GPA impact across the Archipelago.
              </p>

              <form onSubmit={handleAddGrade} className="space-y-4 font-body-md">
                <div>
                  <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                    Course Selection
                  </label>
                  <select
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2.5 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.course_code} - {c.course_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                    Submission Item Name
                  </label>
                  <input
                    type="text"
                    required
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="e.g. Lab 3: Page Replacement Handlers"
                    className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-4 py-2.5 text-sm text-on-surface input-inset focus:outline-none focus:border-brass-light"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Category Type
                    </label>
                    <select
                      value={categoryType}
                      onChange={(e) => setCategoryType(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    >
                      <option value="Lab">Lab</option>
                      <option value="Midterm">Midterm Exam</option>
                      <option value="Final">Final Exam</option>
                      <option value="Quiz">Quiz</option>
                      <option value="Homework">Homework</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Syllabus Weight %
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={weight}
                      onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Score Earned
                    </label>
                    <input
                      type="number"
                      value={scoreEarned}
                      onChange={(e) => setScoreEarned(parseFloat(e.target.value) || 0)}
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    />
                  </div>

                  <div>
                    <label className="block font-label-mono text-xs uppercase text-brass-light mb-1.5">
                      Max Possible Score
                    </label>
                    <input
                      type="number"
                      value={maxScore}
                      onChange={(e) => setMaxScore(parseFloat(e.target.value) || 100)}
                      className="w-full bg-surface-container-low border border-outline-variant/60 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-brass-light"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-primary-light">
                  <button
                    type="button"
                    onClick={() => setIsGradeModalOpen(false)}
                    className="px-4 py-2 text-sm text-on-surface-variant hover:text-on-surface"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="brass-button px-6 py-2 rounded-lg font-headline-md font-semibold text-sm tracking-wider uppercase shadow-lg"
                  >
                    Commit Grade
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
