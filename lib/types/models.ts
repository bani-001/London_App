export interface Note {
  id: string;
  user_id: string;
  title: string;
  content_md: string;
  tags: string[];
  linked_task_ids: string[];
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  user_id: string;
  course_code: string;
  course_name: string;
  professor?: string;
  target_grade: number;
  credits: number;
  color_palette: string;
  current_grade?: number;
  created_at: string;
  updated_at: string;
}

export interface GradeEntry {
  id: string;
  course_id: string;
  user_id: string;
  item_name: string;
  category_type: string;
  weight_percentage: number;
  score_earned: number;
  max_score: number;
  date_recorded: string;
  created_at: string;
}

export interface StudySession {
  id: string;
  user_id: string;
  task_id?: string | null;
  course_id?: string | null;
  duration_seconds: number;
  target_duration_seconds: number;
  started_at: string;
  ended_at: string;
  interrupted_count: number;
  created_at: string;
}

export interface HealthLog {
  id: string;
  user_id: string;
  log_date: string;
  sleep_hours: number;
  sleep_quality?: number;
  water_glasses: number;
  exercised: boolean;
  notes?: string;
  created_at: string;
}

export interface DailyDigest {
  id: string;
  user_id: string;
  digest_date: string;
  headline: string;
  letter_body: string;
  metrics_summary: {
    tasks_completed: number;
    tasks_dodged: number;
    focus_minutes: number;
    leetcode_count: number;
    github_commits: number;
    streak_days: number;
  };
  is_weekly_retro: boolean;
  created_at: string;
}

export interface UserProfile {
  id: string;
  display_name: string;
  avatar_url?: string;
  timezone: string;
  personality_intensity: number; // 1 to 5
  theme_density: 'compact' | 'comfortable';
  quiet_hours_start: string;
  quiet_hours_end: string;
  notification_study: boolean;
  notification_health: boolean;
  notification_reminders: boolean;
  notification_digests: boolean;
}

export interface ConnectedSources {
  leetcode_username?: string;
  github_username?: string;
  github_token?: string;
  spotify_connected?: boolean;
  spotify_user?: string;
}
