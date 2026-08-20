"use client";

import React, { useState } from "react";
import { TopNavbar } from "@/components/navigation/top-navbar";
import { useLondon } from "@/lib/storage/store";
import { Note } from "@/lib/types/models";
import {
  Book,
  Search,
  Plus,
  Trash2,
  Share2,
  MoreVertical,
  Calendar,
  FileText,
  Upload,
  Check,
  Tag,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

export default function NativeArchivePage() {
  const { notes, addNote, updateNote, deleteNote, bulkImportNotes, isLoaded } = useLondon();
  const [selectedNoteId, setSelectedNoteId] = useState<string>(notes[0]?.id || "");
  const [searchQuery, setSearchQuery] = useState("");
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [rawBulkText, setRawBulkText] = useState("");

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-2 border-brass-light border-t-transparent animate-spin" />
      </div>
    );
  }

  const selectedNote = notes.find((n) => n.id === selectedNoteId) || notes[0];

  const handleCreateNote = () => {
    const newNote = addNote("New Cartography Observation", "Begin detailing your observations here...", ["Cartography"]);
    setSelectedNoteId(newNote.id);
    toast.success("New observation parchment created.");
  };

  const handleBulkImport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawBulkText.trim()) return;

    const res = bulkImportNotes(rawBulkText);
    toast.success(`Imported ${res.tasksCreated} new tasks and generated syllabus note archive!`);
    setRawBulkText("");
    setIsBulkModalOpen(false);
  };

  const filteredNotes = notes.filter((n) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return n.title.toLowerCase().includes(q) || n.content_md.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-primary-dark text-on-surface flex flex-col pb-20 relative overflow-hidden">
      <TopNavbar />

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 md:px-10 pt-28 md:pt-32 space-y-6 relative z-10">
        {/* Header & Bulk Actions */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-primary-light pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="enamel-plaque px-2.5 py-0.5 rounded text-[10px] text-white font-label-mono uppercase tracking-wider">
                Cartographic Archives
              </span>
              <span className="font-label-mono text-xs text-ink-muted">// NATIVE MARKDOWN OBSERVATIONS</span>
            </div>
            <h1 className="font-headline-lg text-3xl md:text-5xl text-brass-light">Native Archive & Notes</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsBulkModalOpen(true)}
              className="px-4 py-2.5 rounded-lg bg-surface-card border border-primary-light text-brass-light hover:bg-primary-light transition-colors flex items-center gap-2 font-label-mono text-xs uppercase"
            >
              <Upload size={14} />
              <span>Bulk Syllabus Import</span>
            </button>
            <button
              onClick={handleCreateNote}
              className="brass-button px-5 py-2.5 rounded-lg flex items-center gap-2 font-headline-md font-semibold text-sm shadow-lg tracking-wider uppercase"
            >
              <Plus size={16} />
              <span>New Observation</span>
            </button>
          </div>
        </header>

        {/* 2-Column Split: Ledger Notebooks vs Parchment Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-[680px]">
          {/* Left Column: Notebook Folders & Search */}
          <aside className="lg:col-span-4 bg-surface-card border border-primary-light rounded-3xl p-5 shadow-xl flex flex-col h-full overflow-hidden card-lift">
            {/* Search Input */}
            <div className="relative mb-4">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search archives & ledgers..."
                className="w-full bg-primary-dark border border-outline-variant/60 rounded-lg pl-10 pr-3 py-2 text-xs text-on-surface placeholder-ink-muted input-inset focus:outline-none focus:border-brass-light"
              />
            </div>

            {/* Note List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              <div className="font-label-mono text-[10px] text-brass-dark uppercase tracking-widest px-2 py-1">
                Active Entries ({filteredNotes.length})
              </div>

              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => setSelectedNoteId(note.id)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                    selectedNote?.id === note.id
                      ? "bg-primary-light border-brass-light shadow-md text-on-surface"
                      : "bg-primary-dark/70 border-primary-light text-on-surface-variant hover:bg-primary-light/40"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Book size={14} className={selectedNote?.id === note.id ? "text-brass-light" : "text-ink-muted"} />
                    <span className="font-label-mono text-[10px] text-ink-muted">
                      {new Date(note.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="font-headline-md text-sm font-semibold truncate">{note.title}</h4>
                  <p className="font-body-md text-xs text-ink-muted line-clamp-1 mt-0.5">
                    {note.content_md.slice(0, 70)}
                  </p>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Column: Tactile Parchment Sheet Editor */}
          <section className="lg:col-span-8 parchment-texture border-2 border-brass-dark/70 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col h-full relative overflow-hidden card-lift text-ink-charcoal">
            {selectedNote ? (
              <>
                {/* Parchment Sheet Header */}
                <header className="border-b border-ink-charcoal/15 pb-4 flex justify-between items-center bg-surface-parchment/40 backdrop-blur-sm px-2 -mx-2 -mt-2 pt-2 rounded-t-2xl">
                  <div className="flex items-center gap-3 font-label-mono text-xs text-ink-charcoal/70">
                    <Calendar size={14} />
                    <span>{new Date(selectedNote.created_at).toLocaleDateString()}</span>
                    <span className="opacity-40">|</span>
                    <span>Lat 51.5074° N, Lon 0.1278° W</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        deleteNote(selectedNote.id);
                        toast.success("Observation deleted.");
                      }}
                      className="p-1.5 rounded-full hover:bg-alert-rust/20 text-alert-rust transition-colors"
                      title="Delete Entry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </header>

                {/* Title Input */}
                <input
                  type="text"
                  value={selectedNote.title}
                  onChange={(e) => updateNote(selectedNote.id, { title: e.target.value })}
                  className="w-full bg-transparent border-none font-headline-md text-2xl sm:text-3xl text-ink-charcoal font-bold mt-4 mb-2 focus:outline-none placeholder:text-ink-charcoal/40"
                  placeholder="Observation Title..."
                />

                {/* Markdown Editor Area */}
                <textarea
                  value={selectedNote.content_md}
                  onChange={(e) => updateNote(selectedNote.id, { content_md: e.target.value })}
                  className="flex-1 w-full bg-transparent border-none resize-none font-body-lg text-sm sm:text-base text-ink-charcoal/90 leading-relaxed focus:outline-none placeholder:text-ink-charcoal/30 pt-2"
                  placeholder="Record tactical calculations, formulas, or logs..."
                />

                {/* Status Footer */}
                <footer className="border-t border-ink-charcoal/15 pt-3 mt-auto flex justify-between items-center text-ink-charcoal/60 font-label-mono text-[10px] uppercase">
                  <span>Autosaved locally</span>
                  <span>{selectedNote.content_md.split(/\s+/).filter(Boolean).length} Words</span>
                </footer>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Book size={48} className="text-ink-charcoal/40 mb-2" />
                <p className="font-accent-script text-xl text-ink-charcoal">Select or create an observation.</p>
              </div>
            )}
          </section>
        </div>

        {/* Modal: Bulk Syllabus Import */}
        {isBulkModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-xl bg-primary-dark border-2 border-brass-dark rounded-3xl p-6 sm:p-8 shadow-2xl relative card-lift animate-in fade-in zoom-in-95 duration-200">
              <h2 className="font-headline-md text-2xl text-brass-light mb-1">Bulk Syllabus & Notes Import</h2>
              <p className="font-body-md text-xs text-ink-muted mb-4">
                Paste markdown syllabus schedules, bulleted checklists, or readings. London will parse them into discrete tasks and a synthesized note entry.
              </p>

              <form onSubmit={handleBulkImport} className="space-y-4">
                <textarea
                  rows={8}
                  required
                  value={rawBulkText}
                  onChange={(e) => setRawBulkText(e.target.value)}
                  placeholder={`- [ ] Week 1: Read Operating Systems Ch 1-3\n- [ ] Week 2: Kernel Page Tables Assignment\n- [ ] Week 3: Midterm Review & Lab 2`}
                  className="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl p-4 font-label-mono text-xs text-on-surface input-inset focus:outline-none focus:border-brass-light"
                />

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsBulkModalOpen(false)}
                    className="px-4 py-2 text-sm text-on-surface-variant hover:text-on-surface"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="brass-button px-6 py-2.5 rounded-lg font-headline-md font-semibold text-sm tracking-wider uppercase shadow-lg flex items-center gap-2"
                  >
                    <Sparkles size={16} />
                    <span>Parse & Ingest</span>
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
