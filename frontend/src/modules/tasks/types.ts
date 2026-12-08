import type { Task } from '../../types';

export type TaskStatus = Task['status'];
export type TaskPriority = Task['priority'];

export type TabKey = 'overview' | 'board' | 'list' | 'progress';

export interface TaskComment {
  comment_id: string;
  task_id: string;
  author: string;
  body: string;
  created_at: string;
}

export interface ProgressUpdate {
  update_id: string;
  task_id: string;
  note: string;
  completion_percent: number;
  created_by: string;
  /** Member who submitted the update. The backend must set this from the session. */
  created_by_member_id: string;
  /** Team that owns the task when the update was submitted. */
  team_id: string;
  created_at: string;
}

/** Module-local enrichment of the shared Task type. Shared types stay untouched. */
export interface TaskRecord extends Task {
  description: string;
  assignee_name: string;
  project_title: string;
  /** Team ownership is required for role-based task visibility. */
  team_id: string;
  team_name: string;
  completion_percent: number;
  created_at: string;
  updated_at: string;
  comments: TaskComment[];
  progress_updates: ProgressUpdate[];
}

export interface TaskDraft {
  title: string;
  description: string;
  project_id: string;
  project_title: string;
  assigned_to: string;
  assignee_name: string;
  team_id: string;
  team_name: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string;
  completion_percent: number;
}

export interface NewComment {
  author: string;
  body: string;
}

export interface NewProgressUpdate {
  note: string;
  completion_percent: number;
  created_by: string;
  /** Supplied by the data layer from the authenticated session, never by the form. */
  created_by_member_id?: string;
  team_id?: string;
}

export interface TaskFilters {
  search: string;
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  assignee: string;
  project: string;
  flag: 'all' | 'overdue' | 'blocked';
}

export interface TaskMember {
  id: string;
  name: string;
  team_id?: string;
  team_name?: string;
}

export interface TaskProjectOption {
  id: string;
  title: string;
}

export interface ProjectProgressItem {
  project_id: string;
  title: string;
  total: number;
  completed: number;
  percent: number;
}

export interface ProgressUpdateWithTask extends ProgressUpdate {
  task_title: string;
}

export interface ApiEnvelope<T> {
  success?: boolean;
  message?: string;
  data: T;
}

/**
 * Single contract shared by the demo repository and the future HTTP repository.
 * No UI component talks to axios or mock data directly.
 */
export interface TasksApi {
  list(): Promise<TaskRecord[]>;
  get(id: string): Promise<TaskRecord>;
  create(input: TaskDraft): Promise<TaskRecord>;
  update(id: string, patch: Partial<TaskDraft>): Promise<TaskRecord>;
  remove(id: string): Promise<void>;
  addComment(taskId: string, input: NewComment): Promise<TaskComment>;
  addProgressUpdate(taskId: string, input: NewProgressUpdate): Promise<ProgressUpdate>;
}
