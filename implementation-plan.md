# Implementation Plan: London

**Project Name:** London — Personal Command Center  
**Document Version:** 1.0.0  
**Target Execution Model:** Single Continuous Build Session (Zero Mid-Build Halts; Continuous Execution per AGENTS.md)  
**Core Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Supabase (PostgreSQL, Auth, Storage) + Google Gemini API (`@google/genai`) + Three.js / React Three Fiber (`@react-three/fiber`) + Framer Motion + Rive React Rig  

---

## 0. Build Protocol & Architectural Guardrails

1. **Single-Pass Momentum:** Implementation proceeds sequentially from Phase 0 through Phase 12 in one continuous session without mid-build pauses.
2. **Zero Unauthenticated Surfaces:** Supabase Auth middleware and Row Level Security (RLS) policies are active from Phase 0.
3. **Four-State Completeness:** Every view, widget, and component must ship with Authenticated, Loading, Empty, and Error states.
4. **Cron Isolation:** All automated background jobs (priority re-scoring, postcard synthesis, notification batching) run on fixed deterministic intervals. No automated job may trigger another automated job.
5. **Graceful Fallbacks:** All Gemini and third-party API invocations (LeetCode, GitHub, Spotify) feature timeout wrappers (8000ms max) and fall back cleanly to cached state without throwing unhandled exceptions.

---

## Phase 0: Project Scaffolding, Core Auth & PostgreSQL Schema

### 0.1 Goal
Initialize the Next.js App Router project, install all core dependencies, establish the vintage-travel theme configuration in Tailwind, deploy the complete PostgreSQL schema with Row Level Security (RLS) on all tables, and build out complete Supabase authentication (email/password, Google OAuth, session cookies, route-protecting middleware, password reset).

### 0.2 Modules & Files Touched
- `[NEW]` `package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`
- `[NEW]` `tailwind.config.ts`, `app/globals.css` (Base color tokens, font stacks, shadow definitions from `design.md`)
- `[NEW]` `lib/supabase/client.ts`, `lib/supabase/server.ts`, `lib/supabase/middleware.ts`
- `[NEW]` `middleware.ts` (Edge route protection redirecting `/dashboard/*`, `/settings/*`, `/deck/*`, `/atlas/*`, `/archive/*` to `/login`)
- `[NEW]` `supabase/migrations/20260820000000_initial_schema.sql` (Tables: `profiles`, `connected_sources`, `tasks`, `notes`, `courses`, `grade_entries`, `study_sessions`, `daily_digests`, `health_logs`, plus RLS policies and indexes)
- `[NEW]` `app/(auth)/login/page.tsx`, `app/(auth)/signup/page.tsx`, `app/(auth)/forgot-password/page.tsx`, `app/(auth)/auth/callback/route.ts`
- `[NEW]` `components/ui/*` (Button, Input, Card, Dialog, Toast via `sonner`, Skeleton, Dropdown)
- `[NEW]` `app/layout.tsx`, `app/(auth)/layout.tsx`

### 0.3 Observable Done-When Criteria
- [ ] Next.js dev server starts with zero errors.
- [ ] Visiting `/dashboard` while unauthenticated automatically redirects to `/login`.
- [ ] User can sign up with email/password and log in; session token is persisted in secure `httpOnly` cookies.
- [ ] All 9 database tables exist in Supabase with RLS enabled (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`) and verified direct user isolation.

---

## Phase 1: Global Theme Config, Onboarding Wizard & Settings Engine

### 1.1 Goal
Apply the complete tactile vintage-travel design system globally (reusable Tailwind classes, Fraunces serif, IBM Plex Sans, Caveat script, brass shadows, navy/parchment surfaces). Build the 4-step first-run onboarding wizard with automatic demo seed data generation, and implement the complete, fully functional Settings page.

### 1.2 Modules & Files Touched
- `[NEW]` `app/(app)/onboarding/page.tsx` (Step 1: London Welcome → Step 2: Connect Sources → Step 3: Study & Quiet Preferences → Step 4: Seed Data & Launch)
- `[NEW]` `app/actions/onboarding.ts` (Idempotent seed data generator inserting 3 courses, 5 pre-scored tasks, 2 archive notes, and welcome postcard)
- `[NEW]` `app/(app)/settings/page.tsx`
- `[NEW]` `components/features/settings/profile-form.tsx` (Display name, avatar upload to Supabase Storage, timezone dropdown)
- `[NEW]` `components/features/settings/personality-slider.tsx` (London intensity slider 1–5: Mellow to Chaotic)
- `[NEW]` `components/features/settings/quiet-hours-form.tsx` (Granular notification toggles + start/end time pickers)
- `[NEW]` `components/features/settings/connected-sources-manager.tsx` (LeetCode username & GitHub PAT encrypted storage)
- `[NEW]` `components/features/settings/data-export-button.tsx` (JSON data bundle exporter)
- `[NEW]` `components/features/settings/delete-account-modal.tsx` (Cascade account deletion with confirmation phrase)
- `[NEW]` `app/actions/settings.ts`, `lib/crypto.ts` (Encryption helper for storing tokens)

### 1.3 Observable Done-When Criteria
- [ ] Onboarding wizard executes on first login and transitions seamlessly into the populated dashboard.
- [ ] Seed data populates the database (`is_demo_seed = true`), ensuring the user never lands on a blank slate.
- [ ] Modifying the personality intensity slider, quiet hours, or timezone in Settings updates `profiles` in real time with toast feedback.
- [ ] Clicking "Export Data" triggers a clean `.json` file download containing all relational tables for the user.

---

## Phase 2: Core Unified Task Model, Native Archive, Brain Dump & Command Palette

### 2.1 Goal
Construct the central data layer that all product features read from and write to: the Unified `tasks` table, the Native Archive markdown workspace (with raw notes bulk importer), the global Brain Dump quick-capture modal, and the Cmd+K Command Palette.

### 2.2 Modules & Files Touched
- `[NEW]` `lib/types/task.ts`, `lib/types/note.ts`
- `[NEW]` `app/actions/tasks.ts` (CRUD actions, status transitions, priority score updates)
- `[NEW]` `app/actions/notes.ts` (Markdown notes CRUD, auto-save debounce endpoints)
- `[NEW]` `app/(app)/archive/page.tsx`, `components/features/archive/notes-editor.tsx`, `components/features/archive/notes-sidebar.tsx`
- `[NEW]` `components/features/archive/bulk-import-modal.tsx` (Paste unstructured syllabus/notes dump for automatic parsing)
- `[NEW]` `components/features/tasks/brain-dump-modal.tsx` (Quick capture via 'N' key, triage into task or note)
- `[NEW]` `components/features/navigation/command-palette.tsx` (`cmdk` overlay bound to `Cmd+K` / `Ctrl+K`)
- `[NEW]` `components/features/navigation/top-navbar.tsx` (Navy awning contour header, navigation links, quick action triggers)

### 2.3 Observable Done-When Criteria
- [ ] Tasks can be created, edited, filtered, and marked complete with optimistic UI updates.
- [ ] Notes editor provides smooth markdown editing with auto-save and local draft persistence.
- [ ] Pressing `Cmd+K` opens the Command Palette from anywhere in the app with working navigation and task creation.
- [ ] Pressing `N` opens the Brain Dump modal; captured thoughts can be converted into orbital tasks with one click.

---

## Phase 3: Priority Engine & Unified Task Ledger (List View)

### 3.1 Goal
Deploy the Gemini-powered Priority Engine running on a fixed 3-hour cron schedule with structured JSON scoring and visible 1-line reasoning strings ("why this is ranked here"). Build the high-density Unified Task Ledger list view with multi-category filtering, sorting, and inline priority tooltips.

### 3.2 Modules & Files Touched
- `[NEW]` `lib/prompts/priority-scoring.ts` (Isolated Gemini prompt module with strict JSON schema: `score`, `reasoning`)
- `[NEW]` `app/api/cron/priority-rescore/route.ts` (Cron endpoint protected by Bearer Secret, batching active tasks through Gemini 1.5 Flash)
- `[NEW]` `app/actions/priority.ts` (Debounced manual re-score action with 15-minute cooldown limit)
- `[NEW]` `app/(app)/tasks/page.tsx`, `components/features/tasks/task-ledger-table.tsx`
- `[NEW]` `components/features/tasks/task-row.tsx`, `components/features/tasks/priority-badge.tsx`
- `[NEW]` `components/features/tasks/priority-reasoning-tooltip.tsx` (Vintage wax seal / brass plaque styling)

### 3.3 Background Schedule & Non-Chaining Confirmation
- **Automated Interval:** Every 3 hours (`0 */3 * * *`).
- **Non-Chaining Confirmation:** The priority recalculation script strictly updates `tasks.priority_score` and `priority_reasoning`. It does **not** trigger notifications, digests, or secondary background agents.
- **Observable Done-When:** Tasks display a visible priority score (0–100) and hovering the score surfaces a punchy 1-line reasoning string. Gemini failure gracefully preserves last-cached scores.

---

## Phase 4: Flagship Feature — The Atlas (Spatial Parchment Map)

### 4.1 Goal
Build **The Atlas**: an interactive, navigable 2D/3D parchment world map canvas (Tile 5) where tasks spawn as glowing pins in categorical territories (Archipelago, Forge, Citadel, Sanctuary), pulled inward toward the central "Today" landmark based on deadline proximity. Ensure 100% bidirectional live synchronization with the Task Ledger.

### 4.2 Modules & Files Touched
- `[NEW]` `app/(app)/atlas/page.tsx`
- `[NEW]` `components/canvas/atlas/atlas-canvas.tsx` (Three.js / React Three Fiber parchment terrain with pan/zoom/pitch)
- `[NEW]` `components/canvas/atlas/task-pin.tsx` (Procedural glowing pins sized by `priority_score`, colored by category, animated pulse for imminent deadlines)
- `[NEW]` `components/canvas/atlas/today-landmark.tsx` (Central beacon emitting radial gravity grid lines)
- `[NEW]` `components/canvas/atlas/atlas-controls.tsx` (Zoom, reset view, region quick-jump buttons)
- `[NEW]` `components/features/atlas/task-detail-sheet.tsx` (Flyout drawer opening on pin click)
- `[NEW]` `lib/atlas/coordinate-calculator.ts` (Logarithmic deadline-to-radius math: $R = \min(R_{\text{max}}, R_{\text{base}} \cdot \ln(1 + \Delta t))$)

### 4.3 Observable Done-When Criteria
- [ ] Toggling between List View and Atlas View requires zero reload and reflects the identical task set.
- [ ] Tasks closer to their due date render noticeably closer to the central "Today" landmark.
- [ ] Clicking any pin opens the Task Detail Sheet; marking a task complete immediately updates the pin state to translucent stamped marker.
- [ ] Smooth 60 FPS performance on standard laptop hardware.

---

## Phase 5: Academic Tracker & Coding Trackers (LeetCode & GitHub)

### 5.1 Goal
Implement the Academic Tracker (course registry, weighted grade calculation, trend charts, exam milestones tied to central tasks) and the Coding Trackers (LeetCode GraphQL proxy + GitHub REST events proxy) with bulletproof graceful error degradation.

### 5.2 Modules & Files Touched
- `[NEW]` `app/(app)/academics/page.tsx`
- `[NEW]` `components/features/academics/course-card.tsx`, `components/features/academics/grade-ledger-modal.tsx`
- `[NEW]` `components/features/academics/grade-trend-chart.tsx` (SVG/Recharts visual trajectory against target grade lines)
- `[NEW]` `app/actions/academics.ts`
- `[NEW]` `app/actions/coding-trackers.ts`
- `[NEW]` `components/features/dashboard/leetcode-card.tsx` (Solved Easy/Medium/Hard, streak counter, GraphQL error fallback)
- `[NEW]` `components/features/dashboard/github-card.tsx` (Commit activity, PR count, streak badge, REST error fallback)

### 5.3 Observable Done-When Criteria
- [ ] Entering assignment grades updates course weighted average and remaining score requirements immediately.
- [ ] Valid LeetCode username displays public problem solve stats and streak.
- [ ] When LeetCode or GitHub API fails (or test mock triggers offline mode), the card displays cached telemetry with an amber warning badge without breaking or stalling the dashboard.

---

## Phase 6: Reminders Inbox (Paste & Classify)

### 6.1 Goal
Build the Reminders Inbox as a zero-OAuth manual ingestion pipeline for emails, assignment notices, and announcements. Gemini extracts actionable dates, effort estimates, and courses, routing them directly into the central task ledger.

### 6.2 Modules & Files Touched
- `[NEW]` `lib/prompts/reminder-classification.ts` (Gemini prompt extracting title, date, effort, urgency, category)
- `[NEW]` `app/(app)/inbox/page.tsx`, `components/features/inbox/reminders-inbox.tsx`
- `[NEW]` `components/features/inbox/paste-intake-drawer.tsx`
- `[NEW]` `components/features/inbox/classification-preview-card.tsx` (1-click confirm & route into task orbit)
- `[NEW]` `app/actions/reminders.ts`

### 6.3 Observable Done-When Criteria
- [ ] Pasting a raw syllabus snippet (e.g., *"Midterm next Tuesday 2pm in Hall B, worth 25%"*) correctly extracts the date, title, and course within 2 seconds.
- [ ] Confirming the preview creates an orbital task row in `tasks` with `source = 'reminder_inbox'`.
- [ ] Footer explicitly renders the notice: *"v1 Manual Ingestion Active. Live Gmail & Google Classroom OAuth integrations documented for v2 roadmap."*

---

## Phase 7: Flagship Feature — The Deep Work Deck (3D Turntable Timer) & Spotify Integration

### 7.1 Goal
Construct **The Deep Work Deck**: a skeuomorphic 3D vinyl turntable focus timer (Tile 1) built with Three.js / React Three Fiber. The tonearm mechanically drops on start, its angular position maps directly to elapsed session percentage, pausing lifts the arm, and finishing logs a session record to `study_sessions`. Integrate the official Spotify OAuth flow and now-playing tie-in.

### 7.2 Modules & Files Touched
- `[NEW]` `app/(app)/deck/page.tsx`
- `[NEW]` `components/canvas/deck/turntable-scene.tsx` (R3F Canvas, lighting, turntable chassis, chrome tonearm)
- `[NEW]` `components/canvas/deck/vinyl-record.tsx` (Grooved teal vinyl material, procedural course color rings, rotating platter)
- `[NEW]` `components/canvas/deck/tonearm-controller.tsx` (Smooth mechanical kinematics: cradle $\to$ outer groove $20^\circ \to$ inner groove $55^\circ \to$ lift)
- `[NEW]` `components/features/deck/deck-controls.tsx` (Play/Pause, duration preset pills 25m/50m/90m, task link selector)
- `[NEW]` `components/features/spotify/spotify-connect-button.tsx` (Official Spotify green button per brand guidelines)
- `[NEW]` `components/features/spotify/now-playing-dock.tsx` (Persistent mini-player with album thumbnail & brass scrubber)
- `[NEW]` `components/features/spotify/focus-playlist-modal.tsx`
- `[NEW]` `app/actions/study-sessions.ts`, `app/api/spotify/callback/route.ts`

### 7.3 Observable Done-When Criteria
- [ ] Clicking "Start Focus" lowers the 3D tonearm onto the record; the record begins spinning smoothly at 33.3 RPM aesthetic speed.
- [ ] Tonearm needle angle accurately reflects elapsed session time (midway through session = halfway across grooves).
- [ ] Pausing lifts the needle smoothly; completing logs a row in `study_sessions`.
- [ ] When Spotify is active, the center vinyl label projects the live album artwork; falls back seamlessly to course color skin when inactive.

---

## Phase 8: Health & Habit Tracker

### 8.1 Goal
Implement the frictionless daily health tracker for solo developers (sleep hours, hydration tracking, exercise status, brief mental notes) with automatic integration into the daily postcard digest.

### 8.2 Modules & Files Touched
- `[NEW]` `components/features/health/health-tracker-card.tsx`
- `[NEW]` `components/features/health/hydration-counter.tsx` (Vintage stamp water droplet counter 0–8)
- `[NEW]` `components/features/health/sleep-slider.tsx`
- `[NEW]` `app/actions/health.ts`

### 8.3 Observable Done-When Criteria
- [ ] User can log daily water intake, sleep duration, and workout completion with instant optimistic database updates.
- [ ] Daily totals persist in `health_logs` and render streak indicators.

---

## Phase 9: Notification Digest Engine (Batched Scheduled Queue)

### 9.1 Goal
Deploy the centralized **Notification Digest Engine**: a single batched queue running on a fixed schedule (08:30 and 18:00) that aggregates reminders, deadline warnings, and study prompts into a unified briefing while strictly honoring user Quiet Hours. **Zero unbatched real-time push spam.**

### 9.2 Modules & Files Touched
- `[NEW]` `app/api/cron/notifications-digest/route.ts` (Batched cron route checking active quiet hours before dispatching)
- `[NEW]` `components/features/notifications/notification-center-drawer.tsx`
- `[NEW]` `components/features/notifications/notification-item.tsx` (Postal stamp badges)
- `[NEW]` `app/actions/notifications.ts`

### 9.3 Background Schedule & Non-Chaining Confirmation
- **Automated Interval:** Twice daily at 08:30 and 18:00 user local time (`30 8,18 * * *`).
- **Non-Chaining Confirmation:** Reads from `tasks` and `health_logs` to build an aggregated notification digest. It does **not** trigger priority re-scoring, AI generation, or secondary crons.
- **Observable Done-When:** Alerts during Quiet Hours (e.g. 23:00–08:00) are queued silently into the inbox without firing alarms; morning briefing surfaces the consolidated agenda.

---

## Phase 10: Flagship Feature — The Postcard Digest & Weekly Retro (3D Flip & PNG Export)

### 10.1 Goal
Build **The Postcard Digest**: a 3D-flipping vintage postcard component (Tile 8) for daily summaries and weekly retrospectives. Front face features a stamped cover with Gemini headline in London's voice; back face features London's handwritten-style letter summarizing accomplishments, dodged tasks, focus minutes, and streaks. Implement 1-click high-resolution PNG export via Canvas API.

### 10.2 Modules & Files Touched
- `[NEW]` `lib/prompts/postcard-digest.ts` (Gemini prompt generating headline & letter reflecting personality intensity)
- `[NEW]` `app/api/cron/daily-postcard/route.ts` (Daily cron at 21:00 generating postcard row in `daily_digests`)
- `[NEW]` `app/(app)/digest/page.tsx`, `components/features/digest/postcard-card.tsx` (Framer Motion 3D double-sided flip)
- `[NEW]` `components/features/digest/postcard-front.tsx`, `components/features/digest/postcard-back.tsx`
- `[NEW]` `components/features/digest/postcard-stack-view.tsx` (Weekly 7-card fan-out stack)
- `[NEW]` `components/features/digest/download-postcard-button.tsx` (`html-to-image` 300 DPI PNG exporter)
- `[NEW]` `app/actions/digests.ts`

### 10.3 Background Schedule & Non-Chaining Confirmation
- **Automated Interval:** Daily at 21:00 user local time (`0 21 * * *`).
- **Non-Chaining Confirmation:** Evaluates completed tasks and study logs for the day, writes one row to `daily_digests`, and terminates.
- **Observable Done-When:** User can click the postcard to flip between front and back with smooth 3D physics; clicking "Download Postcard" exports a crisp `.png` image of both sides.

---

## Phase 11: The London Avatar Companion Widget (Rive Rig, Voice I/O, Persona Integration)

### 11.1 Goal
Implement the **London AI Companion Avatar Widget** anchored in the bottom-right dock: a 2D Rive vector rig reflecting the Tile 9 studio-artist character across 7 distinct emotional expressions (Idle, Listening, Thinking, Speaking, Delighted, Smug/Roasting, Nagging), integrated with Web Speech API voice input, Gemini conversational chat, and Web Audio amplitude-driven mouth movement.

### 11.2 Modules & Files Touched
- `[NEW]` `lib/prompts/london-persona.ts` (System prompt directly importing directives from `.agents/skills/london-personality/SKILL.md`)
- `[NEW]` `components/features/avatar/london-avatar-widget.tsx` (Floating bubble dock, expandable to chat and voice overlay)
- `[NEW]` `components/features/avatar/rive-avatar-rig.tsx` (`@rive-app/react-canvas` state machine controller)
- `[NEW]` `components/features/avatar/voice-mode-overlay.tsx` (Web Speech API speech recognition + WebAudio waveform)
- `[NEW]` `components/features/avatar/chat-drawer.tsx`
- `[NEW]` `app/actions/chat.ts` (Streaming Gemini conversation endpoint)

### 11.3 Observable Done-When Criteria
- [ ] Avatar blinks and breathes naturally in Idle state; head tilts and brows lift when mic is active.
- [ ] Avatar switches to Thinking state while Gemini generates response, then speaks with amplitude-synced mouth movement.
- [ ] London's spoken responses faithfully embody the witty, loyal, internet-literate persona from `SKILL.md` (playful roasting on delay, warm grounding on stress).

---

## Phase 12: Comprehensive QA Verification & Delivery Checklist

### 12.1 Goal
Execute a complete pass against the **Non-Negotiable Build Quality Bar** in `PRD.md`. Fix any lingering visual glitches, verify that zero console errors exist, ensure all four states are present across every feature, verify no copyrighted marks exist as literal assets, and document all technical assumptions in `CHANGELOG.md` and `README.md`.

### 12.2 Verification Checklist
- [ ] **Auth Gating:** Unauthenticated requests to private routes (`/dashboard`, `/deck`, `/atlas`, `/settings`, `/tasks`, `/archive`, `/academics`) redirect to `/login`.
- [ ] **The Four-State Mandate:** Every component and page demonstrates verified Authenticated, Loading (skeleton), Empty (clear CTA), and Error (retry banner) states.
- [ ] **No Placeholder Content:** Zero "TODO", "Lorem Ipsum", or dead non-functional buttons across the entire codebase.
- [ ] **Isolated Cron Architecture:** Priority re-scores (every 3h), Postcard digest (daily 21:00), and Notification batching (08:30/18:00) run independently with zero chained agent triggers.
- [ ] **Settings Functionality:** Profile update, personality intensity slider, quiet hours, connected sources management, full JSON data export, and account deletion are 100% operational.
- [ ] **Seed Data Verification:** First-time onboarding lands on a beautifully populated dashboard with courses, tasks, notes, and a welcome postcard.
- [ ] **Asset & IP Protection:** All record skins, map textures, and ephemera are 100% procedural and original; Spotify button complies strictly with official brand guidelines.
- [ ] **Production Build Clean:** `npm run build` succeeds with zero TypeScript errors, zero lint warnings, and zero runtime console errors.

### 12.3 Modules & Files Touched
- `[NEW]` `README.md` (Project overview, environment variable setup: Supabase URL/keys, Gemini API key, Spotify credentials)
- `[NEW]` `CHANGELOG.md` (Complete chronological record of all technical decisions and assumptions)
