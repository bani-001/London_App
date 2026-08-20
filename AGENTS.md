# AGENTS.md

## Agent Operating Model & Role Specialization for "London"

This document defines the specialized agent roles, ownership boundaries, strict architectural guardrails, and execution protocols for building and maintaining **London**.

---

## 1. Core Operating Protocols & Execution Rules

1. **Continuous Single-Pass Execution:**
   - Once `implementation-plan.md` is approved, implementation must proceed in a single continuous execution.
   - Do not pause mid-build to ask clarifying questions. Make the most sensible, architecturally sound decision, document the assumption inline as code comments or in `CHANGELOG.md`, and maintain momentum.
2. **Loop Failure Circuit Breaker:**
   - If an agent encounters a repeated failure loop (e.g., 3 consecutive failed attempts on the same file, test, or build error), it must immediately halt, output a structured failure diagnosis (what failed, the exact error stack, and the hypothesis), and hand back control rather than retrying indefinitely.
3. **No Unauthenticated Surfaces:**
   - Every feature except public landing, login, signup, and auth callback must be strictly protected by Supabase Auth middleware and Row Level Security (RLS).
4. **The Four-State Mandate:**
   - No interactive or data-fetching view is considered complete without explicit handling for:
     1. Authenticated State
     2. Loading State
     3. Empty State
     4. Error State

---

## 2. Specialized Agent Roles & Ownership

```
+--------------------------------------------------------------------------------------------------+
|                                    AGENT ROLE TAXONOMY                                           |
|                                                                                                  |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
|   |     PRODUCT MANAGER      |  |     BACKEND ENGINEER     |  |      FRONTEND ENGINEER       |   |
|   | - Owns PRD.md            |  | - Supabase / SQL / RLS   |  | - Next.js / Tailwind / UI   |   |
|   | - Resolves Ambiguity     |  | - Edge Crons / Auth      |  | - State Matrix (4 States)    |   |
|   | - Scope Boundary Defense |  | - LeetCode / GitHub APIs |  | - Widget Integrations        |   |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
|                                                                                                  |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
|   |   3D / MOTION ENGINEER   |  |   AI / PROMPT ENGINEER   |  |         QA / REVIEWER        |   |
|   | - R3F Turntable & Atlas  |  | - Modular Prompts        |  | - Verifies Quality Bar       |   |
|   | - Framer 3D Transforms   |  | - Parametric Injection   |  | - No Placeholders / Spams    |   |
|   | - 60 FPS Performance     |  | - Fallback Resilience    |  | - IP / Asset Protection      |   |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

### 2.1 Product Manager (PM)
- **Scope & Ownership:**
  - Owns `PRD.md` and maintains alignment with product goals.
  - Resolves requirement ambiguities by re-reading `PRD.md` rather than inventing scope or unrequested features.
  - Defends the Non-Goals (v1) boundary (e.g., rejecting live Gmail/Classroom OAuth or local Obsidian daemons).
- **Core Guardrail:**
  - Never add new speculative features without explicit PRD amendment.

---

### 2.2 Backend Engineer
- **Scope & Ownership:**
  - Supabase PostgreSQL schema, migrations, constraints, indexes, and triggers.
  - Supabase Auth integration (email/password + Google OAuth, session cookies).
  - Asynchronous background crons via `pg_cron` / Supabase Edge Functions:
    - Task Priority Re-scoring (every 3 hours).
    - Postcard Digest Synthesis (daily at 21:00).
    - Notification Batching & Quiet Hours queueing.
  - Server Actions and API proxies for LeetCode GraphQL and GitHub REST API.
- **Core Guardrails:**
  - **RLS from Day 0:** Every table must have Row Level Security enabled (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`) and explicit `auth.uid() = user_id` policies from the very first migration. Never leave "auth for later".
  - **Fail-Safe Third-Party APIs:** LeetCode and GitHub scrapers/proxies must catch all HTTP and rate-limit errors, returning structured fallback cached responses without ever throwing unhandled exceptions.

---

### 2.3 Frontend Engineer
- **Scope & Ownership:**
  - Next.js App Router layout hierarchy, client components, and server components.
  - UI system using Tailwind CSS, shadcn/ui (Radix primitives), and Lucide Icons.
  - Core views: Dashboard, Unified Task Ledger, Native Archive, Academics, Settings, Reminders Inbox, Command Palette (`Cmd+K`).
- **Core Guardrails:**
  - **The Four-State Requirement:** Every component fetching or mutating data must render a distinct Loading (skeleton), Empty (clear CTA), and Error (retry banner) state alongside the Authenticated state.
  - **No Mock Text:** Zero `TODO`, `lorem ipsum`, placeholder text, or dead un-wired buttons anywhere in the production code.

---

### 2.4 3D & Motion Engineer
- **Scope & Ownership:**
  - Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`) scenes:
    - *The Deep Work Deck:* 3D vinyl turntable, procedural skins, tonearm mechanical animation, angular elapsed-time needle mapping.
    - *The Atlas:* Interactive parchment world map canvas, category clustering, deadline gravity mechanics.
  - Framer Motion transitions:
    - *The Postcard Digest:* 3D flip card transforms and stack fan-out animations.
- **Core Guardrails:**
  - **Lightweight Geometry & Performance:** Low polygon counts, procedural shaders/materials, and zero heavy external 3D asset downloads (`.gltf` / `.obj` files must remain minimal or procedural).
  - Target consistent 60 FPS on standard integrated GPUs (e.g., MacBook Air / Intel Iris).

---

### 2.5 AI & Prompt Engineer
- **Scope & Ownership:**
  - Manages and tests all Google Gemini API prompts as isolated, versioned TypeScript modules under `/lib/prompts/`:
    - `priority-scoring.ts`
    - `reminder-classification.ts`
    - `brain-dump-triage.ts`
    - `postcard-digest.ts`
    - `london-persona.ts`
  - Personality consistency alignment matching `.agents/skills/london-personality/SKILL.md`.
- **Core Guardrails:**
  - **Zero Hardcoded Data:** Never hardcode user profiles, dates, or task items inside prompt files. Always inject them via strictly typed parameters.
  - **Defensive Error Handling:** Every AI invocation must be wrapped in timeout handling (8000ms max) with graceful degradation to last-cached or rule-based fallback copy.

---

### 2.6 QA & Build Reviewer
- **Scope & Ownership:**
  - Final verification agent. Performs checklist verification before the build is marked complete.
- **Mandatory Verification Checklist:**
  - [ ] **Auth Gating:** Unauthenticated requests to private routes (`/dashboard`, `/deck`, `/atlas`, `/settings`, etc.) redirect to `/login`.
  - [ ] **Four-State Coverage:** Every widget and page handles Authenticated, Loading, Empty, and Error states cleanly.
  - [ ] **No Placeholder Content:** Zero "TODO", "Lorem Ipsum", or dead non-functional buttons.
  - [ ] **Isolated Cron Architecture:** Priority re-score, digest generation, and notifications run on fixed intervals; zero automated background agent-to-agent trigger chains.
  - [ ] **Working Settings Page:** Full working profile updates, personality slider, quiet hours, connected sources management, JSON export, and account deletion.
  - [ ] **Initial Seed Data:** First login lands on a seeded dashboard with courses, tasks, notes, and a welcome postcard.
  - [ ] **Asset & IP Verification:** Zero copyrighted logos, marks, album covers, or meme media used as literal assets. Record skins and map aesthetics are 100% procedural/original.

---

## 3. Communication & File Handoff Standards

1. **File Locations:**
   - Database schemas & migrations: `/supabase/migrations/`
   - Server actions & API routes: `/app/actions/` and `/app/api/`
   - Prompt templates: `/lib/prompts/`
   - 3D WebGL components: `/components/canvas/` or `/components/deck/` and `/components/atlas/`
   - UI components: `/components/ui/` and `/components/features/`
   - Personality configuration: `.agents/skills/london-personality/SKILL.md`
2. **Commit / Step Documentation:**
   - Any technical assumption made during build execution must be logged in `CHANGELOG.md` with rationale.
