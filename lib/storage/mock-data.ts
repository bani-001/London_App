import { Task } from "@/lib/types/task";
import { Course, GradeEntry, Note, HealthLog, DailyDigest, UserProfile, ConnectedSources } from "@/lib/types/models";

export const initialProfile: UserProfile = {
  id: "usr_london_lead",
  display_name: "Alex Sterling",
  avatar_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCk-5PP0kchUTrwJ_Mc7PXFiCYY_L2xK1cACpEc0DExClkgaRNmHog3Bn8bA6bzEqTixvc4wxg4FbG2iLnBXV0UAszMH5LAzkgDdT-cAOnQk_zl8whvbfgI-NMMv5qwQKFs0yaMLwKc8ICfJOloedhK-Uek4XoDdkR4uaXEwqMlxh1tpTlIw7mBck9cUaGxFOxzLswothWsOZXqsrmY5pjh6y-gyEyMuN3hHhT6APFDyGb1mXnhmCR8KSzqEZu1xrxG9g",
  timezone: "Europe/London",
  personality_intensity: 4,
  theme_density: "comfortable",
  quiet_hours_start: "22:00",
  quiet_hours_end: "08:00",
  notification_study: true,
  notification_health: true,
  notification_reminders: true,
  notification_digests: true,
};

export const initialConnectedSources: ConnectedSources = {
  leetcode_username: "alex_sterling",
  github_username: "alex-sterling",
  github_token: "ghp_mocktoken1234567890abcdef",
  spotify_connected: true,
  spotify_user: "alex_soundscape",
};

export const initialCourses: Course[] = [
  {
    id: "crs_cs350",
    user_id: "usr_london_lead",
    course_code: "CS-350",
    course_name: "Operating Systems & Kernel Design",
    professor: "Prof. A. Turing",
    target_grade: 92.0,
    credits: 4,
    color_palette: "#10b981",
    current_grade: 94.2,
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "crs_cs421",
    user_id: "usr_london_lead",
    course_code: "CS-421",
    course_name: "Algorithms & Complexity",
    professor: "Prof. E. Dijkstra",
    target_grade: 95.0,
    credits: 4,
    color_palette: "#6366f1",
    current_grade: 91.5,
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "crs_math308",
    user_id: "usr_london_lead",
    course_code: "MATH-308",
    course_name: "Linear Algebra & Matrix Theory",
    professor: "Prof. E. Noether",
    target_grade: 88.0,
    credits: 3,
    color_palette: "#f59e0b",
    current_grade: 89.0,
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const initialGradeEntries: GradeEntry[] = [
  {
    id: "grd_1",
    course_id: "crs_cs350",
    user_id: "usr_london_lead",
    item_name: "Lab 1: Virtual Memory Paging",
    category_type: "Lab",
    weight_percentage: 20,
    score_earned: 96,
    max_score: 100,
    date_recorded: "2026-08-10",
    created_at: new Date().toISOString(),
  },
  {
    id: "grd_2",
    course_id: "crs_cs350",
    user_id: "usr_london_lead",
    item_name: "Midterm Examination",
    category_type: "Midterm",
    weight_percentage: 30,
    score_earned: 92,
    max_score: 100,
    date_recorded: "2026-08-15",
    created_at: new Date().toISOString(),
  },
  {
    id: "grd_3",
    course_id: "crs_cs421",
    user_id: "usr_london_lead",
    item_name: "Problem Set 3: DP & Memoization",
    category_type: "Homework",
    weight_percentage: 15,
    score_earned: 90,
    max_score: 100,
    date_recorded: "2026-08-12",
    created_at: new Date().toISOString(),
  },
  {
    id: "grd_4",
    course_id: "crs_math308",
    user_id: "usr_london_lead",
    item_name: "Eigenvalues & SVD Quiz",
    category_type: "Quiz",
    weight_percentage: 25,
    score_earned: 89,
    max_score: 100,
    date_recorded: "2026-08-14",
    created_at: new Date().toISOString(),
  },
];

export const initialTasks: Task[] = [
  {
    id: "tsk_1",
    user_id: "usr_london_lead",
    title: "[CS 350] Implement Page Replacement Algorithm (LRU / Clock)",
    description: "Write kernel page fault handler in C with clock replacement policy and run regression test suite.",
    category: "academics",
    due_date: new Date(Date.now() + 2 * 86400000).toISOString(),
    effort_estimate_mins: 120,
    source: "manual",
    priority_score: 94.5,
    priority_reasoning: "High-credit weight lab with upcoming submission milestone in 48 hours.",
    priority_last_computed_at: new Date().toISOString(),
    status: "in_progress",
    is_demo_seed: true,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "tsk_2",
    user_id: "usr_london_lead",
    title: "Solve 2 LeetCode Mediums on Graph DFS / Topological Sort",
    description: "Target Course Schedule II and Alien Dictionary before evening retro.",
    category: "code",
    due_date: new Date(Date.now() + 6 * 3600000).toISOString(),
    effort_estimate_mins: 45,
    source: "leetcode",
    priority_score: 88.0,
    priority_reasoning: "Streak preservation and upcoming technical interview preparation.",
    priority_last_computed_at: new Date().toISOString(),
    status: "todo",
    is_demo_seed: true,
    created_at: new Date(Date.now() - 43200000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "tsk_3",
    user_id: "usr_london_lead",
    title: "[GitHub] Review PR #14 in open-source CLI toolkit",
    description: "Inspect concurrent buffer pool fix submitted by contributor.",
    category: "code",
    due_date: new Date(Date.now() + 4 * 86400000).toISOString(),
    effort_estimate_mins: 30,
    source: "github",
    priority_score: 62.0,
    priority_reasoning: "Maintainer review queue; moderate urgency.",
    priority_last_computed_at: new Date().toISOString(),
    status: "todo",
    is_demo_seed: true,
    created_at: new Date(Date.now() - 20000000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "tsk_4",
    user_id: "usr_london_lead",
    title: "Submit SWE Intern Applications to Stripe & Figma",
    description: "Polish resume bullet points on distributed telemetry project and submit portals.",
    category: "applications",
    due_date: new Date(Date.now() + 3 * 86400000).toISOString(),
    effort_estimate_mins: 40,
    source: "manual",
    priority_score: 81.5,
    priority_reasoning: "Rolling recruitment window with optimal referral timing.",
    priority_last_computed_at: new Date().toISOString(),
    status: "todo",
    is_demo_seed: true,
    created_at: new Date(Date.now() - 15000000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "tsk_5",
    user_id: "usr_london_lead",
    title: "Hydration & 30-Min Cardio Outdoor Run",
    description: "Clear mental state after morning deep focus block.",
    category: "health",
    due_date: new Date(Date.now() + 8 * 3600000).toISOString(),
    effort_estimate_mins: 30,
    source: "manual",
    priority_score: 75.0,
    priority_reasoning: "Sustained focus recovery and energy replenishment.",
    priority_last_computed_at: new Date().toISOString(),
    status: "todo",
    is_demo_seed: true,
    created_at: new Date(Date.now() - 10000000).toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const initialNotes: Note[] = [
  {
    id: "not_1",
    user_id: "usr_london_lead",
    title: "OS Virtual Memory Architecture (Page Tables & TLB Misses)",
    content_md: `# OS Virtual Memory Notes

## Key Concepts
- **Page Fault Handling:** Trap to kernel -> Save CPU registers -> Find free frame or evict -> Read page from disk -> Update page table -> Restart faulting instruction.
- **TLB (Translation Lookaside Buffer):** Fast associative cache for virtual-to-physical address translations.
- **Clock Algorithm:** Second-chance approximation of LRU using a reference bit.

## Code Snippet
\`\`\`c
struct pte {
    uint32_t frame_num : 20;
    uint32_t present : 1;
    uint32_t rw : 1;
    uint32_t user : 1;
    uint32_t accessed : 1;
    uint32_t dirty : 1;
};
\`\`\`
`,
    tags: ["Academics", "OS", "C"],
    linked_task_ids: ["tsk_1"],
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "not_2",
    user_id: "usr_london_lead",
    title: "Behavioral Interview Framework: The STAR Method",
    content_md: `# Behavioral Interview Framework

## The STAR Method
1. **Situation:** Set the scene and context with concrete metrics.
2. **Task:** What was the specific responsibility or challenge?
3. **Action:** What technical steps did *you* personally implement?
4. **Result:** What was the quantitative outcome? (e.g. 40% latency reduction).

## Core Story Bank
- *Story 1:* Debugging race condition in thread pool under high load.
- *Story 2:* Refactoring legacy monolithic API into event-driven services.
`,
    tags: ["Applications", "InterviewPrep"],
    linked_task_ids: ["tsk_4"],
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const initialHealthLog: HealthLog = {
  id: "hlth_today",
  user_id: "usr_london_lead",
  log_date: new Date().toISOString().split("T")[0],
  sleep_hours: 7.4,
  sleep_quality: 4,
  water_glasses: 6,
  exercised: true,
  notes: "High energy after afternoon session on the Deck.",
  created_at: new Date().toISOString(),
};

export const initialPostcard: DailyDigest = {
  id: "pst_welcome",
  user_id: "usr_london_lead",
  digest_date: new Date().toISOString().split("T")[0],
  headline: "Welcome to Orbit: The Command Center is Calibrated.",
  letter_body: "welcome to london. your tasks, course ledgers, and telemetry decks are seeded and synchronized. the turntable is primed for your first focus session. pick a target from the ledger, cue the needle, and let's get down to business.",
  metrics_summary: {
    tasks_completed: 3,
    tasks_dodged: 1,
    focus_minutes: 110,
    leetcode_count: 2,
    github_commits: 6,
    streak_days: 42,
  },
  is_weekly_retro: false,
  created_at: new Date().toISOString(),
};
