-- ==============================================================================
-- Schema: London Personal Command Center
-- Single Source of Truth + Row Level Security (RLS) Day 0
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT NOT NULL DEFAULT 'Scholar-Developer',
    avatar_url TEXT,
    timezone TEXT NOT NULL DEFAULT 'Europe/London',
    personality_intensity INTEGER NOT NULL DEFAULT 4 CHECK (personality_intensity BETWEEN 1 AND 5),
    theme_density TEXT NOT NULL DEFAULT 'comfortable',
    quiet_hours_start TIME NOT NULL DEFAULT '22:00',
    quiet_hours_end TIME NOT NULL DEFAULT '08:00',
    notification_study BOOLEAN NOT NULL DEFAULT TRUE,
    notification_health BOOLEAN NOT NULL DEFAULT TRUE,
    notification_reminders BOOLEAN NOT NULL DEFAULT TRUE,
    notification_digests BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view and update own profile"
    ON public.profiles
    FOR ALL
    USING (auth.uid() = id);

-- 2. Tasks Table (Single Source of Truth)
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL CHECK (category IN ('academics', 'code', 'health', 'applications', 'personal')),
    due_date TIMESTAMPTZ,
    effort_estimate_mins INTEGER NOT NULL DEFAULT 30,
    source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'leetcode', 'github', 'reminder_inbox', 'brain_dump')),
    source_metadata JSONB DEFAULT '{}'::jsonb,
    priority_score NUMERIC(5,2) NOT NULL DEFAULT 50.00,
    priority_reasoning TEXT NOT NULL DEFAULT 'Pending AI evaluation',
    priority_last_computed_at TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'completed', 'archived')),
    completed_at TIMESTAMPTZ,
    is_demo_seed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own tasks"
    ON public.tasks
    FOR ALL
    USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_tasks_user_status ON public.tasks(user_id, status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON public.tasks(priority_score DESC);

-- 3. Notes Table (Cartography & Expedition Logs)
CREATE TABLE IF NOT EXISTS public.notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL DEFAULT 'Untitled Observation',
    content_md TEXT NOT NULL DEFAULT '',
    tags TEXT[] DEFAULT '{}',
    linked_task_ids UUID[] DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own notes"
    ON public.notes
    FOR ALL
    USING (auth.uid() = user_id);

-- 4. Courses Table (The Archipelago)
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    course_code TEXT NOT NULL,
    course_name TEXT NOT NULL,
    professor TEXT,
    target_grade NUMERIC(5,2) NOT NULL DEFAULT 90.00,
    credits INTEGER NOT NULL DEFAULT 3,
    color_palette TEXT NOT NULL DEFAULT '#10b981',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own courses"
    ON public.courses
    FOR ALL
    USING (auth.uid() = user_id);

-- 5. Grade Entries Table
CREATE TABLE IF NOT EXISTS public.grade_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    item_name TEXT NOT NULL,
    category_type TEXT NOT NULL DEFAULT 'Assignment',
    weight_percentage NUMERIC(5,2) NOT NULL DEFAULT 10.00,
    score_earned NUMERIC(5,2) NOT NULL,
    max_score NUMERIC(5,2) NOT NULL DEFAULT 100.00,
    date_recorded DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.grade_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own grade entries"
    ON public.grade_entries
    FOR ALL
    USING (auth.uid() = user_id);

-- 6. Study Sessions (The Deep Work Deck)
CREATE TABLE IF NOT EXISTS public.study_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    task_id UUID REFERENCES public.tasks(id) ON DELETE SET NULL,
    course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
    duration_seconds INTEGER NOT NULL DEFAULT 1500,
    target_duration_seconds INTEGER NOT NULL DEFAULT 1500,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    interrupted_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.study_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own study sessions"
    ON public.study_sessions
    FOR ALL
    USING (auth.uid() = user_id);

-- 7. Health Logs (The Citadel)
CREATE TABLE IF NOT EXISTS public.health_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    log_date DATE NOT NULL DEFAULT CURRENT_DATE,
    sleep_hours NUMERIC(4,2) NOT NULL DEFAULT 7.5,
    sleep_quality INTEGER DEFAULT 4 CHECK (sleep_quality BETWEEN 1 AND 5),
    water_glasses INTEGER NOT NULL DEFAULT 0,
    exercised BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, log_date)
);

ALTER TABLE public.health_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own health logs"
    ON public.health_logs
    FOR ALL
    USING (auth.uid() = user_id);

-- 8. Daily Postcard Digests
CREATE TABLE IF NOT EXISTS public.daily_digests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    digest_date DATE NOT NULL DEFAULT CURRENT_DATE,
    headline TEXT NOT NULL,
    letter_body TEXT NOT NULL,
    metrics_summary JSONB NOT NULL DEFAULT '{}'::jsonb,
    is_weekly_retro BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.daily_digests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own digests"
    ON public.daily_digests
    FOR ALL
    USING (auth.uid() = user_id);
