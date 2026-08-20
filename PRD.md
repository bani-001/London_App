# Product Requirements Document (PRD): London

**Project Name:** London  
**Tagline:** Personal Command Center for Solo Developer & Student Life  
**Document Version:** 1.0.0  
**Target Platform:** Desktop-First Responsive Web Application  
**Primary Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Supabase (PostgreSQL, Auth, Storage) + Google Gemini API + Three.js / React Three Fiber (@react-three/fiber) + Framer Motion  

---

## 1. Executive Summary & Product Vision

### 1.1 Overview
**London** is an opinionated, unified personal command center designed for a solo developer-student managing an intense, multidimensional workload: university coursework, daily coding practice (LeetCode), open-source software contributions (GitHub), job and internship applications, health routines, and personal projects. 

Instead of fragmenting focus across disparate applications (Notion, Obsidian, LeetCode, GitHub, Google Sheets, Todoist, Pomodoro timers), London consolidates everything into a single, cohesive, aesthetically rich web application. London is not merely a dashboard; it possesses a distinct AI companion personality ("London") powered by Google Gemini, capable of acting as an adaptive strategist, brutal-realist prioritization engine, and daily postmaster.

### 1.2 Core Pillars
1. **Single Source of Truth:** A centralized task/project ledger where all work items live, whether manually created, pasted from syllabi/emails, or ingested from coding platforms.
2. **Deterministic Priority Intelligence:** An asynchronous AI scoring engine that evaluates urgency, impact, and effort, surfacing a visible one-line rationale for every recommendation without jitter or continuous background recalculations.
3. **Tactile, Spatial Interactions:** Replacing boring dashboards with deeply crafted, spatial micro-experiences: a 3D vinyl turntable study timer (*The Deep Work Deck*), an interactive parchment world map (*The Atlas*), and skeuomorphic daily letters (*The Postcard Digest*).
4. **Resilient Self-Sufficiency:** Zero reliance on fragile third-party desktop bridges or complex OAuth integrations for notes or reminders in v1. Complete graceful degradation when upstream APIs are unreachable.

---

## 2. Non-Negotiable Build Quality Bar

> **Verbatim Quality Requirements:**
> - Every feature listed above must include: authenticated access (no feature reachable while logged out except landing/login/signup), a loading state, an empty state, and an error state — no feature is "done" without all four.
> - Settings must be a fully real, working page — not a stub.
> - Seed/demo data must exist so first login is never a blank screen.
> - No placeholder text, no "TODO," no lorem ipsum, no mock buttons that do nothing, anywhere in the shipped app.
> - Every automated background process (priority re-score, digest generation, notification batching) runs on a fixed interval and is documented with that interval — none may be triggered by another automated process (no agent-to-agent chains).
> - Gemini API calls must be rate-aware: debounce/batch where reasonable, and every AI feature must degrade gracefully (cached/last-known state) if the API call fails, rather than breaking the page.
> - Include Non-Goals (v1) explicitly: live Gmail OAuth, live Google Classroom OAuth, external Obsidian/notes bridge, mobile native app — all deferred, documented as future work, not attempted.
> - Include Success Metrics.

---

## 3. Tech Stack & Architecture

### 3.1 Stack Breakdown
- **Frontend Framework:** Next.js 14+ (App Router, React Server Components + Client Islands).
- **Language:** TypeScript 5.x (Strict Type Checking enabled).
- **Styling & UI Library:** Tailwind CSS + shadcn/ui (Radix UI primitives) + Lucide Icons.
- **Animation & Transitions:** Framer Motion (page transitions, micro-interactions, layout morphs, drawer animations).
- **3D Canvas & WebGL:** Three.js + React Three Fiber (`@react-three/fiber`) + `@react-three/drei`.
- **Database & Backend:** Supabase (PostgreSQL 15+, Supabase Auth with Row Level Security, Supabase Storage for exported artifacts/assets, Supabase Edge Functions/Database Webhooks/pg_cron for scheduled tasks).
- **AI / LLM Engine:** Google Gemini API (`gemini-1.5-pro` or `gemini-1.5-flash` via `@google/genai` SDK) for structured data extraction, classification, priority evaluation, and personality-driven digest copy.
- **Client State & Caching:** TanStack Query v5 (React Query) for server state management, optimistic mutations, and resilient caching.
- **Image Generation / Export:** `html-to-image` / Canvas API for client-side rendering and downloading 3D Postcard cards as high-resolution PNGs.

### 3.2 System Architecture Diagram
```
+--------------------------------------------------------------------------------------------------+
|                                           CLIENT BROWSER                                         |
|                                                                                                  |
|   +------------------------------------------------------------------------------------------+   |
|   | Next.js App Router (Client Components / Radix / Framer Motion / Three.js R3F Canvas)     |   |
|   +-----------------------------+----------------------------------------------+-------------+   |
|                                 |                                              |                 |
|                                 v (Optimistic UI / TanStack Query)             v (Canvas Export) |
|                     +-----------------------+                       +---------------------+      |
|                     | Supabase Client (RLS) |                       | Postcard PNG Export |      |
|                     +-----------+-----------+                       +---------------------+      |
+---------------------------------|----------------------------------------------------------------+
                                  | HTTPS / WSS
                                  v
+--------------------------------------------------------------------------------------------------+
|                                          SUPABASE CLOUD                                          |
|                                                                                                  |
|   +------------------------------------------------------------------------------------------+   |
|   | PostgreSQL Database (Single Tasks Ledger, Notes, Academics, Profiles, Settings, Logs)    |   |
|   | Row Level Security (RLS) enforcing `auth.uid() = user_id` across all tables              |   |
|   +-----------------------------+----------------------------------------------+-------------+   |
|                                 ^                                              ^                 |
|                                 | pg_cron / Edge Trigger                       | Service Role    |
|   +-----------------------------+-----------+                      +-----------+-------------+   |
|   | pg_cron Schedule (Fixed Intervals)      |                      | Supabase Edge Functions |   |
|   | - Every 3h: Recompute Task Priorities   |                      | Next.js Server Actions  |   |
|   | - Daily (e.g. 21:00): Generate Postcard |                      | - GitHub REST Proxy     |   |
|   | - Batched Notifications Engine          |                      | - LeetCode GraphQL Proxy|   |
|   +-----------------------------------------+                      +-------------+-----------+   |
+----------------------------------------------------------------------------------|---------------+
                                                                                   |
                                                                                   v HTTPS
                                                                 +---------------------------------+
                                                                 |        EXTERNAL APIS            |
                                                                 | - Google Gemini 1.5 API         |
                                                                 | - LeetCode Public GraphQL       |
                                                                 | - GitHub REST API (PAT Auth)    |
                                                                 +---------------------------------+
```

---

## 4. User Personas & Problem Scenarios

### 4.1 Primary Persona: The Overclocked Solo Builder / Student
- **Profile:** Alex, a 3rd-year CS student actively preparing for SWE internships, maintaining 2 open-source repos, taking 4 core university courses, keeping a 150-day LeetCode streak, and attempting to sleep 7.5 hours per night.
- **Pain Points:**
  - *Context-Switching Tax:* 6+ tabs constantly open (Canvas, LeetCode, GitHub, Notion, Google Calendar, Forest App).
  - *Priority Paralysis:* Staring at 40 unchecked items without knowing whether an urgent OS assignment outweighs submitting a job referral or solving the daily LeetCode medium.
  - *Tool Fatigue:* Maintenance overhead of custom Obsidian vaults or heavy Notion workspaces that frequently break.
  - *Burnout Disconnect:* Inability to visually reflect on daily progress without feelings of inadequacy.

---

## 5. Non-Goals (v1 Scope Boundary)

To ensure shipping velocity, rock-solid stability, and zero brittle dependencies, the following items are strictly deferred to future milestones:

1. **No Live Gmail OAuth / Google Classroom OAuth:** Direct Google Workspace OAuth verification and webhooks are explicitly excluded for v1. Reminders and assignment extraction are handled cleanly via the **Reminders Inbox (Paste & Classify)** interface.
2. **No Local Obsidian / File-System Bridge:** No local WebSockets, no desktop daemon, and no directory watchers. All notes, brain dumps, and tasks reside inside London's cloud database with markdown import/export.
3. **No Native Mobile Application:** London v1 is a desktop-first responsive web application (PWA-ready). Native iOS/Android builds via React Native/Capacitor will not be attempted in v1.
4. **No Real-Time Direct Push Notifications:** Zero intrusive browser push permission prompts or instant notification popups. All notifications are strictly routed through the batched **Notification Digest Engine** during scheduled non-quiet hours.
5. **No Direct Agent-to-Agent Autonomous Loops:** Background cron tasks are strictly scheduled and isolated. No background process triggers another background process automatically.

---

## 6. System Features & Technical Specifications

### Feature 1: Authentication, Session Management & First-Run Onboarding

#### 1.1 Requirements & Specifications
- **Authentication Providers:**
  - Supabase Auth email/password with secure email verification and password reset flows.
  - Supabase Google OAuth 2.0 provider with single-click sign-in.
  - Persistent auth state stored via secure `httpOnly` cookies managed through Next.js Supabase Auth Helpers (`@supabase/ssr`).
- **Security & Authorization:**
  - Enforce Supabase Row Level Security (RLS) on 100% of tables: `auth.uid() = user_id`.
  - Middleware-level route protection: All routes under `/dashboard/*`, `/settings/*`, `/deck/*`, `/atlas/*`, `/archive/*` redirect unauthenticated visitors to `/login`.
- **First-Run Onboarding Wizard (3–4 Progressive Steps):**
  - *Step 1 (The Welcome):* London introduces itself in text, setting the tone based on an initial personality preference.
  - *Step 2 (Source Connection):* Optional input for LeetCode public username and GitHub Personal Access Token (stored encrypted). Allows "Skip for now".
  - *Step 3 (Routines & Preferences):* Selection of daily study hour target, preferred quiet hours (e.g., 22:00–08:00), primary university term/semester dates, and initial theme density.
  - *Step 4 (Seed Data Generation):* Automatic execution of a database seed procedure. Generates a curated, realistic initial dataset (3 sample courses, 5 pre-scored tasks, 2 notes, sample LeetCode/GitHub mock baseline if unlinked, and 1 welcome postcard) so the user never lands on a blank slate.
  - *Assumption: The seed data procedure is idempotent and tagged with `is_demo_seed = true`, allowing the user to purge demo data with one click later from Settings.*

#### 1.2 State Handling
- **Loading State:** Full-screen minimalist London branding skeleton with smooth pulse animation.
- **Empty State:** N/A for Auth; Onboarding always renders Step 1.
- **Error State:** Inline shadcn `Alert` component with exact error messaging (e.g., "Invalid login credentials", "Password reset token expired").

---

### Feature 2: Settings Engine & Connected Sources

#### 2.1 Requirements & Specifications
- **User Profile Management:**
  - Display Name, Avatar upload (stored in Supabase Storage bucket `avatars`), and Timezone dropdown (auto-detected via `Intl.DateTimeFormat().resolvedOptions().timeZone`).
- **London Personality Intensity Slider:**
  - Range: `1 (Mellow / Encouraging)` to `5 (Chaotic / Brutally Honest Strategist)`.
  - Stored in `profiles.personality_intensity`. Directly adjusts the system prompt temperature and tone parameters during Gemini API synthesis.
- **Notification Preferences & Quiet Hours:**
  - Granular toggles per category: Study Reminders, Health/Hydration/Movement Prompts, Deadline Warnings, Daily Digest Dispatch.
  - Quiet Hours Time Range Picker (e.g., Start: `23:00`, End: `07:30`). No digest or notification will be dispatched during this interval.
- **Theme & Layout Density:**
  - Density Toggle: `Compact` (high information density, reduced padding, 12px text option) vs. `Comfortable` (spacious cards, 14-16px text).
- **Connected Sources Management:**
  - *LeetCode:* Public username input. Includes a "Test Connection" button calling the server action GraphQL proxy. Editable and removable at any time.
  - *GitHub:* Personal Access Token (PAT with `repo`, `read:user` scopes). Encrypted at rest via Postgres pgcrypto/Supabase Vault before storage. Editable and removable at any time.
- **Data Export & Account Termination:**
  - *Full Data Export:* Generates and downloads a single `.json` zip bundle containing tasks, notes, study logs, grades, and digest history.
  - *Delete Account:* Double-confirmation modal requiring the user to type `DELETE MY ACCOUNT FOREVER`. Executes a cascade delete on `auth.users` and all associated user relational rows.

#### 2.2 State Handling
- **Loading State:** Form field skeleton placeholders with shimmer effects.
- **Empty State:** Inputs default to placeholder values or empty inputs with clear helper labels.
- **Error State:** Field-level validation errors using `zod` + `react-hook-form` and toast alerts via `sonner` on server action failure.

---

### Feature 3: Unified Task & Project Model (Single Source of Truth)

#### 3.1 Requirements & Specifications
- **Single Source of Truth Principle:** Every view in London (List View, The Atlas map view, The Deep Work Deck session picker, Daily Digest) reads from and writes to a single unified `tasks` table.
- **Database Schema (`tasks` Table):**
  - `id` (UUID, Primary Key, Default `gen_random_uuid()`)
  - `user_id` (UUID, Foreign Key referencing `auth.users`, Indexed)
  - `title` (Text, Required, Non-empty)
  - `description` (Text, Optional, Markdown-compatible)
  - `category` (Enum: `'academics' | 'code' | 'health' | 'applications' | 'personal'`)
  - `due_date` (TIMESTAMPTZ, Optional)
  - `effort_estimate_mins` (Integer, Default `30`)
  - `source` (Enum: `'manual' | 'leetcode' | 'github' | 'reminder_inbox' | 'brain_dump'`)
  - `source_metadata` (JSONB, e.g., `{ "github_issue_url": "...", "leetcode_slug": "..." }`)
  - `priority_score` (Float, Range `0.00` to `100.00`, Default `50.00`)
  - `priority_reasoning` (Text, Default `'Default initial priority'`)
  - `priority_last_computed_at` (TIMESTAMPTZ)
  - `status` (Enum: `'todo' | 'in_progress' | 'completed' | 'archived'`, Default `'todo'`)
  - `completed_at` (TIMESTAMPTZ, Nullable)
  - `created_at` (TIMESTAMPTZ, Default `now()`)
  - `updated_at` (TIMESTAMPTZ, Default `now()`)
- **Data Integrity & Consistency:**
  - Optimistic UI updates with TanStack Query.
  - Postgres triggers automatically update `updated_at` and set `completed_at = now()` when `status` transitions to `'completed'`.

#### 3.2 State Handling
- **Loading State:** Multi-row skeleton cards with animated shimmer in List view; shimmering node placeholders in Atlas view.
- **Empty State:** "Zero tasks in orbit. Press `C` or Cmd+K to capture a new task or import notes." with quick-action creation button.
- **Error State:** Banner with retry button: "Failed to sync task ledger. Working with cached offline records."

---

### Feature 4: Priority Engine & Gemini Scoring

#### 4.1 Requirements & Specifications
- **Execution Model:** Automated priority evaluation runs on a **fixed cron schedule every 3 hours** via Supabase pg_cron + Edge Function. **Never executed on every keystroke or task edit.**
- **Manual Trigger Option:** A single manual "Recalculate Priorities" button on the dashboard, rate-limited via database debounce to at most once every 15 minutes per user.
- **Gemini Reasoning Pipeline:**
  - The Edge Function gathers all incomplete tasks (`status IN ('todo', 'in_progress')`) for the user.
  - Context payload sent to Gemini API (`gemini-1.5-flash` for low latency and structured JSON output):
    - Current timestamp and user timezone.
    - Active course list and upcoming exam dates.
    - Tasks list with titles, due dates, effort estimates, categories, and sources.
    - User personality setting (`mellow` to `chaotic`).
  - Gemini outputs a strictly typed JSON schema containing:
    - `task_id` (UUID)
    - `score` (Float between 0.0 and 100.0)
    - `reasoning` (String, strictly max 100 characters: a crisp, punchy explanation of *why* this task is ranked here).
- **Graceful Degradation:**
  - If the Gemini API call exceeds timeout (8000ms) or returns an HTTP 429/500 error, the Priority Engine maintains the existing `priority_score` and appends a fallback prefix if uncomputed: `"(Last cached) Due in X days"`.
  - The UI displays the last successful recalculation timestamp.

#### 4.2 State Handling
- **Loading State:** Subtle badge next to Priority header: "Prioritizing orbital tasks..." with a spinner; table remains fully interactive.
- **Empty State:** If no tasks exist, priority engine sleeps silently.
- **Error State:** Non-blocking toast: "AI Priority Engine temporarily unreachable; displaying last known priority ordering."

---

### Feature 5: Native Archive (Zero-Dependency Notes & Bulk Importer)

#### 5.1 Requirements & Specifications
- **In-App Notes Workspace:**
  - Full-featured, minimalist markdown editor built directly into London.
  - Backed by the `notes` table in Supabase (`id`, `user_id`, `title`, `content_md`, `tags`, `linked_task_ids`, `created_at`, `updated_at`).
  - Auto-saving with a 1000ms client debounce and instant local storage backup.
- **One-Time Bulk Importer:**
  - Onboarding and Settings modal: "Paste Your Existing Notes / Syllabus Dump".
  - Accepts raw text, multi-file markdown pastes, or task lists.
  - Gemini parsing engine extracts structured tasks and standalone archive documents, creating database rows in a single batch transaction.
- **Zero External Dependencies:**
  - No Obsidian plugins, no local HTTP servers, no filesystem bridges. Everything is securely stored in Supabase with standard markdown import and export.

#### 5.2 State Handling
- **Loading State:** Left sidebar note tree skeleton + editor canvas skeleton.
- **Empty State:** Clean document interface displaying: "Your archive is clean. Start typing your thoughts or paste unstructured notes to organize."
- **Error State:** Persistent local draft preservation with an alert: "Cloud sync failed. Your edits are saved locally. Click to retry."

---

### Feature 6: Academic Tracker

#### 6.1 Requirements & Specifications
- **Course Management:**
  - Create and manage university courses (`course_code`, `course_name`, `target_grade`, `credits`, `color_palette`).
- **Grading Ledger & Weight Calculation:**
  - Record grade entries (`item_name`, `category_type`: Quiz, Midterm, Final, Homework, `weight_percentage`, `score_earned`, `max_score`).
  - Real-time automatic calculation of current weighted average and required remaining score to achieve target grade.
- **Trend Charts:**
  - Visual trend line charts rendered with SVG/Recharts displaying cumulative grade trajectory over the semester against target goal lines.
- **Exam Milestone Countdown:**
  - Direct integration into the Single Tasks table: creating an exam milestone auto-creates a high-priority task in the central ledger.

#### 6.2 State Handling
- **Loading State:** Chart container skeleton with shimmer grid lines.
- **Empty State:** "No courses enrolled this term. Add your first course to track grades and assignments."
- **Error State:** "Unable to calculate grade projection. Verify individual assignment weights."

---

### Feature 7: Coding Trackers (LeetCode & GitHub)

#### 7.1 Requirements & Specifications
- **LeetCode Stats Ingestion:**
  - Ingestion via public LeetCode GraphQL endpoint (`https://leetcode.com/graphql`) through a Next.js Server Action proxy.
  - Zero authentication required; queries public user profile: total solved (Easy, Medium, Hard), current streak, and acceptance rate.
  - Ingestion interval: Cached for 6 hours in `coding_metrics_cache`.
- **GitHub Activity Ingestion:**
  - Ingestion via GitHub REST API (`https://api.github.com/users/{username}/events`) using user-provided Personal Access Token.
  - Tracks commit counts, pull request submissions, open-source repository contributions, and current daily contribution streaks.
  - Ingestion interval: Cached for 3 hours in `coding_metrics_cache`.
- **Bulletproof Graceful Degradation:**
  - *Hard Requirement:* A failure on LeetCode GraphQL or GitHub REST must **never** crash or stall dashboard rendering.
  - If upstream returns 403, 404, 429, or network failure, the respective widget renders an informative offline state with the last successfully cached metrics and a clear label: *"Couldn't reach LeetCode right now (Showing data from 4h ago)"*.

#### 7.2 State Handling
- **Loading State:** Dual metric card skeletons showing numeric shimmer blocks.
- **Empty State (Unlinked):** "Connect LeetCode / GitHub in Settings to unlock automated daily coding telemetry."
- **Error State (API Down / Invalid Username):** Clean amber warning card: "LeetCode API rate-limited or unreachable. Cached stats preserved."

---

### Feature 8: Reminders Inbox (Paste & Classify)

#### 8.1 Requirements & Specifications
- **Purpose:** Reliable, zero-OAuth alternative for incoming communications (emails, Slack messages, professor announcements, Canvas assignment snippets).
- **Quick Capture Paste Canvas:**
  - User opens Reminders Inbox (or triggers Cmd+K `Paste Reminder`) and pastes raw text snippets.
- **Gemini Classification & Routing Engine:**
  - Prompt extracts: Actionable title, course/project association, due date/time, estimated effort, and urgency rating.
  - Automatically creates an entry in the single `tasks` table with `source = 'reminder_inbox'`.
  - Surfaces a 1-click confirmation drawer: "London identified: *CS301 Homework 4 due Friday 11:59 PM (Est. 90 mins)*. [Confirm & Add to Orbit] [Edit]".
- **Future Integration Notice:**
  - Explicit UI note in Inbox footer: *"v1 Manual Ingestion Active. Live Gmail & Google Classroom OAuth integrations documented for v2 roadmap."*

#### 8.2 State Handling
- **Loading State:** Shimmering analysis pulse while Gemini parses the raw text snippet (max 2 seconds).
- **Empty State:** "Inbox clear. Paste syllabus updates, email snippets, or task dumps here for instant AI parsing."
- **Error State:** "AI classification parsing failed. Text saved to Brain Dump as raw note for manual conversion."

---

### Feature 9: Productivity Suite & Auxiliary Modules

#### 9.1 Brain Dump Quick Capture
- Global floating or key-bound (`N`) modal to capture raw, unfiltered thoughts.
- Items are stored in a rapid triage queue, allowing 1-click conversion into tasks, archive notes, or immediate dismissal.

#### 9.2 Global Command Palette (Cmd/Ctrl + K)
- Built with `cmdk` (shadcn Command component).
- Instant navigation: Switch between Dashboard, Atlas, Deep Work Deck, Archive, Academics, and Settings.
- Quick actions: "New Task", "Start 25m Focus", "Paste Reminder", "Recalculate Priorities", "Toggle Theme Density".

#### 9.3 Health & Habit Tracker
- Simple, friction-free daily checklists: Sleep duration (hours), Hydration glasses (0–8), Daily Exercise/Movement (Yes/No), Medication/Supplements.
- Visual streak counts integrated into the daily Postcard Digest.

#### 9.4 Notification Digest Engine
- **Single Batched Architecture:** Zero immediate real-time push notifications.
- Supabase scheduled cron batches all pending alerts into a unified briefing dispatched at designated daily checkpoint times (e.g., Morning Kickoff at 08:30, Evening Retro at 21:00).
- Fully honors user quiet hours.

---

## 7. Flagship Features: Deep Dive

```
+--------------------------------------------------------------------------------------------------+
|                                    FLAGSHIP FEATURES OF LONDON                                   |
|                                                                                                  |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
|   |   THE DEEP WORK DECK     |  |   THE POSTCARD DIGEST    |  |          THE ATLAS           |   |
|   |                          |  |                          |  |                              |   |
|   |  - 3D Vinyl Turntable    |  |  - 3D Flipping Card      |  |  - Interactive 2D/3D Map     |   |
|   |  - Procedural Record Skin|  |  - Gemini Persona Note   |  |  - Task Orbit Regions        |   |
|   |  - Tonearm Progress Link |  |  - PNG High-Res Export   |  |  - Deadline Gravity Pull     |   |
|   |  - Session Ledger Write  |  |  - Weekly Stack Review   |  |  - Single-Table Realtime Sync|   |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

---

### Flagship A: The Deep Work Deck

#### A.1 Concept & Philosophy
Focus timers should not resemble stressful kitchen timers or clinical digital countdowns. **The Deep Work Deck** is a tactile, skeuomorphic 3D audio-visual turntable built using Three.js and React Three Fiber (`@react-three/fiber`).

#### A.2 3D Model & Interaction Specifications
- **The Vinyl Record:**
  - Rendered in real-time WebGL with realistic grooved normal maps, anisotropic reflections, and a custom procedural center label.
  - **Dynamic Record Skinning:** The center label and vinyl tint are generated dynamically based on the selected task or course category (e.g., Deep Crimson for *Algorithms*, Electric Cyan for *Distributed Systems*, Forest Green for *Health*). No copyrighted third-party album artwork is used.
  - *Assumption: Record skin color palettes are derived deterministically using a hash of the course name or category enum.*
- **The Tonearm & Angular Progress Mapping:**
  - **Mechanical State Machine:**
    - *Idle State:* Tonearm is resting in the cradle (`angle = 0°`). Record is stationary.
    - *Play / Focus State:* Tonearm smoothly rotates and lowers onto the outer rim of the vinyl (`angle = 20°`). The record begins spinning at a smooth, constant rotational velocity (`33.3 RPM` aesthetic speed).
    - *Elapsed Progress Mapping:* The tonearm’s rotational angle linearly interpolates between the outer groove (`20°`) and the inner run-out groove (`55°`) as a direct function of elapsed focus session time:
      $$\theta(t) = \theta_{\text{start}} + \left( \frac{t_{\text{elapsed}}}{t_{\text{total}}} \right) \cdot (\theta_{\text{end}} - \theta_{\text{start}})$$
      At a glance, the user visually assesses remaining focus time simply by looking at the needle's physical position.
    - *Pause State:* Tonearm smoothly lifts vertically with an eased spring animation (`y + 0.5 units`); vinyl rotation decelerates to a stop.
    - *Complete State:* Needle reaches inner run-out groove; tonearm gently lifts and returns to the cradle; vinyl decelerates to zero; a subtle analog vinyl hiss/pop sound effect concludes the session.
- **Session Ledger Persistence:**
  - Every completed or paused focus session logs a record to `study_sessions` linked directly to the parent `task_id` (`duration_seconds`, `started_at`, `ended_at`, `interrupted_count`).

#### A.3 State Handling
- **Loading State:** 3D canvas placeholder with a sleek spinning wireframe ring and loading text: *"Spinning up turntable deck..."*
- **Empty State (No Task Selected):** Turntable displays an unbranded sleek obsidian vinyl: *"Select a task from orbit to cue the record."*
- **Error State (WebGL Unsupported):** Graceful fallback to an elegant 2D animated circular progress disc with identical timer controls.

---

### Flagship B: The Postcard Digest

#### B.1 Concept & Philosophy
End-of-day reports should feel like an evocative keepsake rather than a cold spreadsheet. The **Postcard Digest** transforms daily summaries and weekly retrospectives into a physical-feeling, 3D double-sided vintage postcard.

#### B.2 Visual & Mechanical Specifications
- **3D Card Flip Component:**
  - Built with Framer Motion 3D / CSS 3D perspective transforms with realistic spring physics.
  - User can click, drag, or spacebar-flip the card from Front to Back.
- **The Front Cover:**
  - Stylized postal stamp with current date cancellation mark.
  - Aesthetic retro-monochrome cover art representing London's persona.
  - A bold, single-line headline written by Gemini summarizing the day's overarching narrative in London's voice (e.g., *"Wednesday: The Day Algorithms Bent to Your Will."*).
- **The Back (The Letter):**
  - Styled with a warm textured parchment background and clean handwriting-style typography.
  - **London's Personal Letter:** An AI-synthesized debrief reflecting the user’s personality intensity setting:
    - *Accomplished:* Direct recap of completed tasks.
    - *Dodged:* Brutally honest or dryly witty observation of postponed high-priority tasks.
    - *Telemetry:* Total focus minutes logged on the Deck, LeetCode problems solved, GitHub commits pushed, and health habits checked.
- **One-Click PNG Keepsake Export:**
  - Integrated with `html-to-image` / Canvas API.
  - User clicks **"Download Postcard"** to export a crisp, high-resolution 300 DPI `.png` image of both sides for personal journaling or sharing.
- **Weekly Retro Stack View:**
  - On Sunday evenings, the view stacks the past 7 daily postcards into an interactive, fan-out 3D deck, concluding with a master Weekly Summary Postcard.

#### B.3 State Handling
- **Loading State:** Shimmering postcard outline flipping gently in place while Gemini generates the daily letter.
- **Empty State (First Day / No Activity):** London writes a special Day 1 Welcome Letter introducing the dashboard and outlining initial targets.
- **Error State:** If Gemini is offline, the back of the postcard renders using a deterministic template populated with raw metrics and a default message: *"London recorded your telemetry offline today."*

---

### Flagship C: The Atlas

#### C.1 Concept & Philosophy
Task management lists often fail to convey geographic density, urgency gravity, and category clustering. **The Atlas** is a continuous, navigable 2D/3D parchment world map representing the user's workload as an explorable landscape.

#### C.2 Spatial Mechanics & Visual Specifications
- **Canvas & Aesthetic:**
  - Stylized antique cartographic canvas with subtle grid topography, continental landmass contours, compass rose, and parchment grain shaders.
- **Categorical Continents & Regions:**
  - Tasks naturally spawn within thematic continental territories:
    - *The Academy Archipelago* (Academics & Coursework)
    - *The Iron Forge* (Coding, LeetCode, GitHub)
    - *The Citadel of Opportunity* (Job & Internship Applications)
    - *The Sanctuary* (Health, Sleep, Habits)
- **Deadline Proximity Gravity & "Today" Landmark:**
  - At the geographic center of the Atlas sits the **"Today" Beacon / Capital**.
  - **Radial Distance Formula:** A task's distance $R$ from the center is directly proportional to time remaining until its deadline:
    $$R = \min(R_{\text{max}}, R_{\text{base}} \cdot \ln(1 + \Delta t_{\text{hours}}))$$
    As deadlines draw near, task pins physically pull inward toward the central "Today" landmark. Overdue tasks pulse red in the immediate central perimeter.
- **Pin Visual Encoding:**
  - **Pin Scale & Glow:** Proportional to `priority_score` (0–100). Higher priority tasks are larger and emit a distinct ambient illumination.
  - **Status Indicator:** Todo (solid marker), In-Progress (orbiting satellite ring), Completed (translucent stamped marker).
- **Interactivity & Perfect Dual-View Synchronization:**
  - Pan, zoom, and pitch controls via mouse drag, wheel, and multi-touch gestures.
  - Clicking any pin opens the full Task Detail Sheet with zero latency.
  - *Hard Requirement:* The Atlas is an exact alternate visualization of the single `tasks` table. Toggling between List View and Atlas View requires zero data reloading and maintains 100% bidirectional state parity.

#### C.3 State Handling
- **Loading State:** Map grid slowly emerges from fog-of-war parchment shader.
- **Empty State:** A pristine, uncharted map with a central compass: *"No active pins in territory. Press C to plant your first task marker."*
- **Error State:** Map displays cached pins with a banner: *"Spatial positioning running on cached coordinates."*

---

## 8. State Handling Matrix

To satisfy the Non-Negotiable Quality Bar, every feature must implement all four core states:

| Feature Area | 1. Authenticated State | 2. Loading State | 3. Empty State | 4. Error State |
| :--- | :--- | :--- | :--- | :--- |
| **Auth & Onboarding** | Redirects to Dashboard if session valid | Center logo pulse + shimmer | N/A (Step 1 active) | Form alert with exact validation error |
| **Settings Engine** | Form populated with live Supabase data | Input field skeletons | Defaults with clear placeholder helpers | Toast error on failed update + field hints |
| **Unified Task Ledger** | Active task list with sorting/filters | Shimmering card rows | "Zero tasks in orbit" + quick-add CTA | "Sync failed" banner + cached view |
| **Priority Engine** | AI score badge + 1-line reasoning string | "Prioritizing..." badge + spinner | Silent standby | Non-blocking fallback to cached score |
| **Native Archive** | Markdown editor + note navigation tree | Sidebar tree + editor skeleton | Clean canvas with intro prompts | "Sync failed. Local draft saved." banner |
| **Academic Tracker** | Course cards + weighted grade charts | Chart canvas skeleton grid | "No courses added yet" + Add button | "Calculation error. Check weights." alert |
| **Coding Trackers** | Daily stats + streak flame counters | Metric card number skeletons | "Connect accounts in Settings" | Amber alert: "API down. Showing cached" |
| **Reminders Inbox** | Raw paste drawer + parsed task preview | AI extraction pulse indicator | "Inbox clear. Paste snippet here." | "Parsing failed. Saved to raw notes." |
| **The Deep Work Deck** | 3D vinyl turntable with active skin | Turntable wireframe spin loader | Obsidian record + "Select task" | 2D circular progress disc fallback |
| **The Postcard Digest**| 3D flipping card with Gemini letter | Shimmering card flip loader | Day 1 Welcome Letter from London | Deterministic template with raw metrics |
| **The Atlas** | Interactive parchment map with pins | Fog-of-war parchment fade-in | Uncharted map with compass + CTA | Cached pin positions with warning banner |

---

## 9. Background Jobs, Cron Schedules & Rate Limits

All background processes are asynchronous, deterministic, and isolated. No automated process triggers another automated process.

```
+--------------------------------------------------------------------------------------------------+
|                                    SCHEDULED CRON ARCHITECTURE                                   |
|                                                                                                  |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
|   |  TASK PRIORITY RE-SCORE  |  |  POSTCARD DIGEST ENGINE  |  |  NOTIFICATION BATCH ENGINE   |   |
|   |                          |  |                          |  |                              |   |
|   |  - Fixed: Every 3 Hours  |  |  - Fixed: Daily at 21:00 |  |  - Fixed: 08:30 and 18:00    |   |
|   |  - Supabase pg_cron      |  |  - Supabase pg_cron      |  |  - Respects Quiet Hours      |   |
|   |  - Batched Gemini Flash  |  |  - Gemini 1.5 Synthesis  |  |  - Zero Real-Time Spam       |   |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

### 9.1 Documented Intervals & Execution Rules
1. **Task Priority Re-Score Engine:**
   - *Interval:* Every 3 hours (`0 */3 * * *`).
   - *Mechanism:* Supabase `pg_cron` invokes an Edge Function.
   - *Batching & Rate Limits:* Queries up to 50 active tasks per user, submits a single structured JSON request to Gemini 1.5 Flash, and performs a bulk SQL update.
2. **Postcard Daily Digest Synthesis:**
   - *Interval:* Daily at 21:00 user local time (`0 21 * * *`).
   - *Mechanism:* Supabase `pg_cron` evaluates completed tasks, focus minutes, and coding stats for the day, then generates a single postcard record in `daily_digests`.
3. **Notification Digest Batching:**
   - *Interval:* Twice daily at 08:30 and 18:00 (`30 8,18 * * *`).
   - *Mechanism:* Pulls unread alerts, clusters them into a single morning or evening briefing, and suppresses all pushes during configured Quiet Hours.
4. **Third-Party Telemetry Polling:**
   - *LeetCode GraphQL:* Cached for 6 hours.
   - *GitHub REST API:* Cached for 3 hours.
   - *Assumption: Client-side requests check cache timestamp in `coding_metrics_cache` before dispatching server action fetches.*

---

## 10. Database Schema Specifications (PostgreSQL / Supabase)

### 10.1 Complete Table Index

```sql
-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Profiles & User Preferences
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT 'Developer',
  avatar_url TEXT,
  timezone TEXT NOT NULL DEFAULT 'UTC',
  personality_intensity INTEGER NOT NULL DEFAULT 3 CHECK (personality_intensity BETWEEN 1 AND 5),
  theme_density TEXT NOT NULL DEFAULT 'comfortable' CHECK (theme_density IN ('compact', 'comfortable')),
  quiet_hours_start TIME NOT NULL DEFAULT '22:00',
  quiet_hours_end TIME NOT NULL DEFAULT '08:00',
  notification_study BOOLEAN NOT NULL DEFAULT TRUE,
  notification_health BOOLEAN NOT NULL DEFAULT TRUE,
  notification_reminders BOOLEAN NOT NULL DEFAULT TRUE,
  notification_digests BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Connected Credentials (Encrypted)
CREATE TABLE connected_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  leetcode_username TEXT,
  github_token_encrypted TEXT,
  github_username TEXT,
  last_leetcode_sync TIMESTAMPTZ,
  last_github_sync TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- 3. Unified Tasks & Projects (Single Source of Truth)
CREATE TYPE task_category AS ENUM ('academics', 'code', 'health', 'applications', 'personal');
CREATE TYPE task_source AS ENUM ('manual', 'leetcode', 'github', 'reminder_inbox', 'brain_dump');
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'completed', 'archived');

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category task_category NOT NULL DEFAULT 'personal',
  due_date TIMESTAMPTZ,
  effort_estimate_mins INTEGER NOT NULL DEFAULT 30,
  source task_source NOT NULL DEFAULT 'manual',
  source_metadata JSONB DEFAULT '{}'::jsonb,
  priority_score NUMERIC(5,2) NOT NULL DEFAULT 50.00,
  priority_reasoning TEXT NOT NULL DEFAULT 'Initial score',
  priority_last_computed_at TIMESTAMPTZ,
  status task_status NOT NULL DEFAULT 'todo',
  completed_at TIMESTAMPTZ,
  is_demo_seed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_tasks_user_status ON tasks(user_id, status);
CREATE INDEX idx_tasks_due_date ON tasks(user_id, due_date);

-- 4. Native Notes & Archive
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'Untitled Note',
  content_md TEXT NOT NULL DEFAULT '',
  tags TEXT[] DEFAULT '{}',
  linked_task_ids UUID[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Academic Courses & Grades
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_code TEXT NOT NULL,
  course_name TEXT NOT NULL,
  target_grade NUMERIC(5,2) NOT NULL DEFAULT 90.00,
  credits INTEGER NOT NULL DEFAULT 3,
  color_palette TEXT NOT NULL DEFAULT '#3b82f6',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE grade_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  category_type TEXT NOT NULL DEFAULT 'Homework',
  weight_percentage NUMERIC(5,2) NOT NULL,
  score_earned NUMERIC(5,2) NOT NULL,
  max_score NUMERIC(5,2) NOT NULL DEFAULT 100.00,
  date_recorded DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Study Deck Focus Sessions
CREATE TABLE study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id) ON DELETE SET NULL,
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  duration_seconds INTEGER NOT NULL,
  target_duration_seconds INTEGER NOT NULL,
  started_at TIMESTAMPTZ NOT NULL,
  ended_at TIMESTAMPTZ NOT NULL,
  interrupted_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Postcard & Daily Digest Records
CREATE TABLE daily_digests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  digest_date DATE NOT NULL,
  headline TEXT NOT NULL,
  letter_body TEXT NOT NULL,
  metrics_summary JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_weekly_retro BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, digest_date, is_weekly_retro)
);

-- 8. Health & Daily Habit Tracking
CREATE TABLE health_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  sleep_hours NUMERIC(3,1),
  water_glasses INTEGER DEFAULT 0,
  exercised BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, log_date)
);

-- 9. Enable Row Level Security (RLS) on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE connected_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE grade_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_digests ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_logs ENABLE ROW LEVEL SECURITY;

-- 10. Direct User RLS Policies
CREATE POLICY "Users own their profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users own their connected sources" ON connected_sources FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users own their tasks" ON tasks FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users own their notes" ON notes FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users own their courses" ON courses FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users own their grade entries" ON grade_entries FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users own their study sessions" ON study_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users own their daily digests" ON daily_digests FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users own their health logs" ON health_logs FOR ALL USING (auth.uid() = user_id);
```

---

## 11. Seed & Demo Data Specifications

To fulfill the requirement that no user ever lands on a blank first screen, completing onboarding executes the following seed bundle (tagged with `is_demo_seed = true`):

### 11.1 Seed Entities
- **Courses (3 Seed Courses):**
  - `CS 350: Operating Systems & Kernel Design` (Target: 92%, Color: Emerald `#10b981`)
  - `CS 421: Algorithms & Complexity` (Target: 95%, Color: Indigo `#6366f1`)
  - `MATH 308: Linear Algebra & Matrix Theory` (Target: 88%, Color: Amber `#f59e0b`)
- **Tasks (5 Pre-Scored Orbital Tasks):**
  - `[CS 350] Implement Virtual Memory Page Replacement Algorithm` (Category: Academics, Due: In 2 days, Effort: 120m, Priority: 94.5, Reason: *"Approaching deadline with high credit impact"*)
  - `Solve 2 LeetCode Mediums on Dynamic Programming` (Category: Code, Due: Today 23:59, Effort: 45m, Priority: 88.0, Reason: *"Daily streak preservation and interview prep"*)
  - `[GitHub] Review PR #14 in open-source CLI toolkit` (Category: Code, Due: In 4 days, Effort: 30m, Priority: 62.0, Reason: *"Active maintainer review cycle"*)
  - `Submit Software Engineer Intern Application to Stripe & Figma` (Category: Applications, Due: In 3 days, Effort: 40m, Priority: 81.5, Reason: *"Rolling recruitment window priority"*)
  - `Hydration & 30-Min Cardio Run` (Category: Health, Due: Today 20:00, Effort: 30m, Priority: 75.0, Reason: *"Sustained focus recovery requirement"*)
- **Notes (2 Archive Records):**
  - `OS Virtual Memory Cheat Sheet (Page Fault Handling, TLB Misses)`
  - `Behavioral Interview Framework: STAR Method Bullet Points`
- **Initial Postcard Digest:**
  - Day 1 Postcard from London: *"Welcome to Orbit, Developer. Your command center is calibrated and seeded. Let's make today count."*

---

## 12. Success Metrics & Key Performance Indicators (KPIs)

### 12.1 Quantitative Performance Metrics
1. **Interaction Speed:**
   - First Contentful Paint (FCP) $\le 1.2\text{s}$ on desktop broadband.
   - 3D WebGL Canvas initialization (The Deep Work Deck & The Atlas) $\le 800\text{ms}$.
   - Task creation and list filtering latency $\le 50\text{ms}$ (via optimistic local updates).
2. **Reliability & Availability:**
   - 99.9% uptime on core CRUD operations (Tasks, Notes, Academics).
   - 0% uncaught crash rate when LeetCode GraphQL or GitHub REST APIs are down (100% graceful degradation compliance).
   - Rate limit headroom: 0 unhandled Gemini 429 quota exhaustion errors through smart client-side debouncing and 3-hour cron batching.

### 12.2 Product Engagement & Efficacy Metrics
1. **Daily Active Engagement:**
   - Daily Postcard Generation & Flip Rate $\ge 85\%$ of active users.
   - Deep Work Deck sessions completed: $\ge 2$ focus sessions per active day.
2. **Priority Engine Trust:**
   - Task completion alignment: $\ge 70\%$ of completed tasks originate from the top 3 AI-ranked recommendations.
3. **Command Palette Utilization:**
   - $\ge 40\%$ of all navigational transitions and task captures initiated via `Cmd+K`.

---

## 13. Security, Privacy & Local Storage Considerations

1. **Authentication Security:**
   - Tokens stored exclusively in secure `httpOnly`, `SameSite=Lax` cookies.
   - No sensitive Supabase Service Role keys exposed in client-side bundles (`NEXT_PUBLIC_` restricted strictly to anonymous public keys).
2. **Third-Party Credential Protection:**
   - User GitHub Personal Access Tokens are encrypted before insertion into `connected_sources` using PostgreSQL `pgcrypto` symmetric encryption.
3. **Data Isolation:**
   - Row Level Security (RLS) policies verified with automated integration tests ensuring strict isolation between user accounts.
4. **Offline Resilience:**
   - TanStack Query cache persistence with `localStorage` fallback ensures note drafts and task lists remain readable and editable during intermittent offline periods.

---

## 14. Roadmap & Documented Future Enhancements (v2 Horizon)

*Documented for future milestones after v1 build verification:*
1. **v2.1:** Live Google Workspace OAuth Integration (Gmail snippet auto-sync & Google Classroom assignment auto-ingestion).
2. **v2.2:** Obsidian Bidirectional Local Daemon (Optional local WebSocket bridge for bi-directional `.md` file vault syncing).
3. **v2.3:** Native Mobile Companion (React Native PWA wrapper with lock-screen turntable live activities).
4. **v2.4:** Audio Ambience Engine for Deep Work Deck (Procedural lofi, binaural beats, and mechanical vinyl surface audio synthesis).
