export type TaskCategory = 'academics' | 'code' | 'health' | 'applications' | 'personal';
export type TaskSource = 'manual' | 'leetcode' | 'github' | 'reminder_inbox' | 'brain_dump';
export type TaskStatus = 'todo' | 'in_progress' | 'completed' | 'archived';

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  due_date: string | null;
  effort_estimate_mins: number;
  source: TaskSource;
  source_metadata?: Record<string, any>;
  priority_score: number; // 0.00 - 100.00
  priority_reasoning: string;
  priority_last_computed_at?: string | null;
  status: TaskStatus;
  completed_at?: string | null;
  is_demo_seed?: boolean;
  created_at: string;
  updated_at: string;
}

export interface TaskFilterOptions {
  category?: TaskCategory | 'all';
  status?: TaskStatus | 'all';
  searchQuery?: string;
  sortBy?: 'priority' | 'due_date' | 'created_at';
}
