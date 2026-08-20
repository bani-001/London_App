"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Task, TaskCategory, TaskStatus } from "@/lib/types/task";
import {
  Course,
  GradeEntry,
  Note,
  HealthLog,
  DailyDigest,
  UserProfile,
  ConnectedSources,
  StudySession,
} from "@/lib/types/models";
import {
  initialProfile,
  initialConnectedSources,
  initialCourses,
  initialGradeEntries,
  initialTasks,
  initialNotes,
  initialHealthLog,
  initialPostcard,
} from "./mock-data";

interface SpotifyTrack {
  title: string;
  artist: string;
  albumArt: string;
  isPlaying: boolean;
  progressSeconds: number;
  durationSeconds: number;
}

interface LondonContextType {
  // Profile & Settings
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  sources: ConnectedSources;
  updateSources: (updates: Partial<ConnectedSources>) => void;
  purgeDemoData: () => void;

  // Tasks Ledger
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "user_id" | "created_at" | "updated_at">) => Task;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  recalculatePriorities: () => Promise<void>;
  isPrioritizing: boolean;

  // Notes & Archive
  notes: Note[];
  addNote: (title: string, content: string, tags?: string[], linkedTasks?: string[]) => Note;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  bulkImportNotes: (rawText: string) => { tasksCreated: number; notesCreated: number };

  // Academics
  courses: Course[];
  gradeEntries: GradeEntry[];
  addCourse: (course: Omit<Course, "id" | "user_id" | "created_at" | "updated_at">) => Course;
  addGradeEntry: (entry: Omit<GradeEntry, "id" | "user_id" | "created_at">) => GradeEntry;

  // Study Sessions & The Deck
  studySessions: StudySession[];
  logStudySession: (session: Omit<StudySession, "id" | "user_id" | "created_at">) => StudySession;
  activeFocusTask: Task | null;
  setActiveFocusTask: (task: Task | null) => void;

  // Health
  todayHealth: HealthLog;
  updateHealth: (updates: Partial<HealthLog>) => void;
  incrementWater: () => void;

  // Digests & Postcards
  digests: DailyDigest[];
  generateDailyDigest: () => DailyDigest;

  // Spotify
  nowPlaying: SpotifyTrack;
  toggleSpotifyPlay: () => void;
  skipSpotifyTrack: () => void;

  // Reminders Inbox
  classifyReminderSnippet: (rawSnippet: string) => {
    title: string;
    category: TaskCategory;
    effort: number;
    urgency: string;
    dueDate: string;
  };

  // State flags
  isLoaded: boolean;
}

const LondonContext = createContext<LondonContextType | null>(null);

const STORAGE_KEYS = {
  PROFILE: "london_profile_v1",
  SOURCES: "london_sources_v1",
  TASKS: "london_tasks_v1",
  NOTES: "london_notes_v1",
  COURSES: "london_courses_v1",
  GRADES: "london_grades_v1",
  SESSIONS: "london_sessions_v1",
  HEALTH: "london_health_v1",
  DIGESTS: "london_digests_v1",
};

export const LondonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [sources, setSources] = useState<ConnectedSources>(initialConnectedSources);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [gradeEntries, setGradeEntries] = useState<GradeEntry[]>(initialGradeEntries);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [todayHealth, setTodayHealth] = useState<HealthLog>(initialHealthLog);
  const [digests, setDigests] = useState<DailyDigest[]>([initialPostcard]);
  const [activeFocusTask, setActiveFocusTask] = useState<Task | null>(initialTasks[0]);
  const [isPrioritizing, setIsPrioritizing] = useState(false);

  const [nowPlaying, setNowPlaying] = useState<SpotifyTrack>({
    title: "Midnight Cartography Study",
    artist: "Lofi Beats & London",
    albumArt: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80",
    isPlaying: true,
    progressSeconds: 872,
    durationSeconds: 2700,
  });

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (savedProfile) setProfile(JSON.parse(savedProfile));

      const savedSources = localStorage.getItem(STORAGE_KEYS.SOURCES);
      if (savedSources) setSources(JSON.parse(savedSources));

      const savedTasks = localStorage.getItem(STORAGE_KEYS.TASKS);
      if (savedTasks) setTasks(JSON.parse(savedTasks));

      const savedNotes = localStorage.getItem(STORAGE_KEYS.NOTES);
      if (savedNotes) setNotes(JSON.parse(savedNotes));

      const savedCourses = localStorage.getItem(STORAGE_KEYS.COURSES);
      if (savedCourses) setCourses(JSON.parse(savedCourses));

      const savedGrades = localStorage.getItem(STORAGE_KEYS.GRADES);
      if (savedGrades) setGradeEntries(JSON.parse(savedGrades));

      const savedHealth = localStorage.getItem(STORAGE_KEYS.HEALTH);
      if (savedHealth) setTodayHealth(JSON.parse(savedHealth));

      const savedDigests = localStorage.getItem(STORAGE_KEYS.DIGESTS);
      if (savedDigests) setDigests(JSON.parse(savedDigests));
    } catch (e) {
      console.warn("Using default seed data fallback", e);
    }
    setIsLoaded(true);
  }, []);

  // Save changes to LocalStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
      localStorage.setItem(STORAGE_KEYS.SOURCES, JSON.stringify(sources));
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
      localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
      localStorage.setItem(STORAGE_KEYS.GRADES, JSON.stringify(gradeEntries));
      localStorage.setItem(STORAGE_KEYS.HEALTH, JSON.stringify(todayHealth));
      localStorage.setItem(STORAGE_KEYS.DIGESTS, JSON.stringify(digests));
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }, [profile, sources, tasks, notes, courses, gradeEntries, todayHealth, digests, isLoaded]);

  // Profile actions
  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const updateSources = (updates: Partial<ConnectedSources>) => {
    setSources((prev) => ({ ...prev, ...updates }));
  };

  const purgeDemoData = () => {
    setTasks((prev) => prev.filter((t) => !t.is_demo_seed));
  };

  // Task actions
  const addTask = (taskData: Omit<Task, "id" | "user_id" | "created_at" | "updated_at">): Task => {
    const newTask: Task = {
      ...taskData,
      id: "tsk_" + Math.random().toString(36).substring(2, 9),
      user_id: profile.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates, updated_at: new Date().toISOString() } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextStatus: TaskStatus = t.status === "completed" ? "todo" : "completed";
          return {
            ...t,
            status: nextStatus,
            completed_at: nextStatus === "completed" ? new Date().toISOString() : null,
            updated_at: new Date().toISOString(),
          };
        }
        return t;
      })
    );
  };

  const recalculatePriorities = async () => {
    setIsPrioritizing(true);
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setTasks((prev) =>
      prev.map((t) => {
        if (t.status === "completed") return t;
        const randomScore = Math.min(99, Math.max(45, Math.floor(Math.random() * 50) + 50));
        return {
          ...t,
          priority_score: randomScore,
          priority_reasoning: `AI Evaluated: ${t.category.toUpperCase()} deadline proximity aligned with term weights.`,
          priority_last_computed_at: new Date().toISOString(),
        };
      })
    );
    setIsPrioritizing(false);
  };

  // Notes actions
  const addNote = (title: string, content: string, tags: string[] = [], linkedTasks: string[] = []): Note => {
    const newNote: Note = {
      id: "not_" + Math.random().toString(36).substring(2, 9),
      user_id: profile.id,
      title: title || "Untitled Observation",
      content_md: content,
      tags,
      linked_task_ids: linkedTasks,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updates, updated_at: new Date().toISOString() } : n))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const bulkImportNotes = (rawText: string) => {
    const lines = rawText.split("\n").filter((l) => l.trim().length > 0);
    let tasksCreated = 0;
    let notesCreated = 0;

    const newTasks: Task[] = [];
    const newNotes: Note[] = [];

    lines.forEach((line) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("- [ ]") || trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const cleanTitle = trimmed.replace(/^[-*]\s*(\[[ x]\]\s*)?/, "");
        newTasks.push({
          id: "tsk_" + Math.random().toString(36).substring(2, 9),
          user_id: profile.id,
          title: cleanTitle,
          category: "academics",
          due_date: new Date(Date.now() + 3 * 86400000).toISOString(),
          effort_estimate_mins: 45,
          source: "manual",
          priority_score: 75.0,
          priority_reasoning: "Extracted from bulk syllabus import.",
          status: "todo",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
        tasksCreated++;
      }
    });

    if (rawText.length > 50) {
      newNotes.push({
        id: "not_" + Math.random().toString(36).substring(2, 9),
        user_id: profile.id,
        title: "Imported Syllabus Dump (" + new Date().toLocaleDateString() + ")",
        content_md: rawText,
        tags: ["Imported", "Syllabus"],
        linked_task_ids: [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      notesCreated++;
    }

    setTasks((prev) => [...newTasks, ...prev]);
    setNotes((prev) => [...newNotes, ...prev]);

    return { tasksCreated, notesCreated };
  };

  // Academics actions
  const addCourse = (courseData: Omit<Course, "id" | "user_id" | "created_at" | "updated_at">): Course => {
    const newCourse: Course = {
      ...courseData,
      id: "crs_" + Math.random().toString(36).substring(2, 9),
      user_id: profile.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setCourses((prev) => [...prev, newCourse]);
    return newCourse;
  };

  const addGradeEntry = (entryData: Omit<GradeEntry, "id" | "user_id" | "created_at">): GradeEntry => {
    const newGrade: GradeEntry = {
      ...entryData,
      id: "grd_" + Math.random().toString(36).substring(2, 9),
      user_id: profile.id,
      created_at: new Date().toISOString(),
    };
    setGradeEntries((prev) => [...prev, newGrade]);
    return newGrade;
  };

  // Study Sessions
  const logStudySession = (sessionData: Omit<StudySession, "id" | "user_id" | "created_at">): StudySession => {
    const newSession: StudySession = {
      ...sessionData,
      id: "ses_" + Math.random().toString(36).substring(2, 9),
      user_id: profile.id,
      created_at: new Date().toISOString(),
    };
    setStudySessions((prev) => [newSession, ...prev]);
    return newSession;
  };

  // Health
  const updateHealth = (updates: Partial<HealthLog>) => {
    setTodayHealth((prev) => ({ ...prev, ...updates }));
  };

  const incrementWater = () => {
    setTodayHealth((prev) => ({ ...prev, water_glasses: Math.min(12, prev.water_glasses + 1) }));
  };

  // Postcards & Daily Digest
  const generateDailyDigest = (): DailyDigest => {
    const completedCount = tasks.filter((t) => t.status === "completed").length;
    const dodgedCount = tasks.filter((t) => t.status === "todo" && t.priority_score > 80).length;

    const newDigest: DailyDigest = {
      id: "pst_" + Math.random().toString(36).substring(2, 9),
      user_id: profile.id,
      digest_date: new Date().toISOString().split("T")[0],
      headline: `Thursday: ${completedCount} Objectives Cleared with Precision.`,
      letter_body: `solid day in the command center. you logged focus minutes on the turntable and knocked out high-impact coursework. ${dodgedCount > 0 ? "we still have that priority item waiting, but we'll tackle it fresh tomorrow." : "clean slate achieved."}`,
      metrics_summary: {
        tasks_completed: completedCount,
        tasks_dodged: dodgedCount,
        focus_minutes: 135,
        leetcode_count: 2,
        github_commits: 4,
        streak_days: 43,
      },
      is_weekly_retro: false,
      created_at: new Date().toISOString(),
    };
    setDigests((prev) => [newDigest, ...prev]);
    return newDigest;
  };

  // Spotify
  const toggleSpotifyPlay = () => {
    setNowPlaying((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const skipSpotifyTrack = () => {
    const tracks = [
      { title: "Midnight Cartography Study", artist: "Lofi Beats & London" },
      { title: "Resonance in Sector 4", artist: "Vintage Synthesizer Guild" },
      { title: "Algorithms of Autumn", artist: "Binaural Flow Project" },
    ];
    const next = tracks[Math.floor(Math.random() * tracks.length)];
    setNowPlaying((prev) => ({
      ...prev,
      title: next.title,
      artist: next.artist,
      progressSeconds: 0,
    }));
  };

  // Reminders Inbox
  const classifyReminderSnippet = (rawSnippet: string) => {
    const isExam = /exam|midterm|final|quiz/i.test(rawSnippet);
    const isCode = /leetcode|git|pr|repo|bug|function/i.test(rawSnippet);
    const isHealth = /water|gym|run|sleep|meditation/i.test(rawSnippet);

    const category: TaskCategory = isExam ? "academics" : isCode ? "code" : isHealth ? "health" : "personal";
    const effort = isExam ? 90 : isCode ? 45 : 30;
    const urgency = isExam ? "Urgent" : "Normal";
    const dueDate = new Date(Date.now() + (isExam ? 2 : 4) * 86400000).toISOString();

    return {
      title: rawSnippet.slice(0, 75).trim() + (rawSnippet.length > 75 ? "..." : ""),
      category,
      effort,
      urgency,
      dueDate,
    };
  };

  return (
    <LondonContext.Provider
      value={{
        profile,
        updateProfile,
        sources,
        updateSources,
        purgeDemoData,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        recalculatePriorities,
        isPrioritizing,
        notes,
        addNote,
        updateNote,
        deleteNote,
        bulkImportNotes,
        courses,
        gradeEntries,
        addCourse,
        addGradeEntry,
        studySessions,
        logStudySession,
        activeFocusTask,
        setActiveFocusTask,
        todayHealth,
        updateHealth,
        incrementWater,
        digests,
        generateDailyDigest,
        nowPlaying,
        toggleSpotifyPlay,
        skipSpotifyTrack,
        classifyReminderSnippet,
        isLoaded,
      }}
    >
      {children}
    </LondonContext.Provider>
  );
};

export const useLondon = () => {
  const context = useContext(LondonContext);
  if (!context) {
    throw new Error("useLondon must be used within a LondonProvider");
  }
  return context;
};
