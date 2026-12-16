import type {
  ProgressUpdateWithTask,
  ProjectProgressItem,
  TaskFilters,
  TaskMember,
  TaskPriority,
  TaskProjectOption,
  TaskRecord,
} from '../types';

export function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === 'string' && error) return error;
  return 'Something went wrong. Please try again.';
}

export function localDate(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 3_600_000).toISOString();
}

export function formatDate(value: string): string {
  if (!value) return '—';
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateTime(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function isOverdue(task: TaskRecord): boolean {
  if (task.status === 'completed' || !task.due_date) return false;
  const due = new Date(`${task.due_date}T00:00:00`);
  if (Number.isNaN(due.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}

export function isBlocked(task: TaskRecord): boolean {
  return task.status === 'blocked';
}

export function deriveMembers(tasks: TaskRecord[]): TaskMember[] {
  const seen = new Map<string, TaskMember>();
  tasks.forEach((task) => {
    if (!task.assigned_to) return;
    if (!seen.has(task.assigned_to)) {
      seen.set(task.assigned_to, {
        id: task.assigned_to,
        name: task.assignee_name || task.assigned_to,
        team_id: task.team_id,
        team_name: task.team_name,
      });
    }
  });
  return Array.from(seen.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export function deriveProjects(tasks: TaskRecord[]): TaskProjectOption[] {
  const seen = new Map<string, TaskProjectOption>();
  tasks.forEach((task) => {
    if (!task.project_id) return;
    if (!seen.has(task.project_id)) {
      seen.set(task.project_id, { id: task.project_id, title: task.project_title || task.project_id });
    }
  });
  return Array.from(seen.values()).sort((a, b) => a.title.localeCompare(b.title));
}

export function filterTasks(tasks: TaskRecord[], filters: TaskFilters): TaskRecord[] {
  const query = filters.search.trim().toLowerCase();

  return tasks
    .filter((task) => {
      if (query) {
        const haystack = [
          task.title,
          task.description,
          task.assignee_name,
          task.project_title,
          task.project_id,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (filters.status !== 'all' && task.status !== filters.status) return false;
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
      if (filters.assignee !== 'all' && task.assigned_to !== filters.assignee) return false;
      if (filters.project !== 'all' && task.project_id !== filters.project) return false;
      if (filters.flag === 'overdue' && !isOverdue(task)) return false;
      if (filters.flag === 'blocked' && !isBlocked(task)) return false;
      return true;
    })
    .sort((a, b) => a.due_date.localeCompare(b.due_date));
}

export function overallCompletion(tasks: TaskRecord[]): number {
  if (tasks.length === 0) return 0;
  const total = tasks.reduce((sum, task) => sum + clampPercent(task.completion_percent), 0);
  return Math.round(total / tasks.length);
}

export function computeProjectProgress(tasks: TaskRecord[]): ProjectProgressItem[] {
  const grouped = new Map<string, ProjectProgressItem>();

  tasks.forEach((task) => {
    const existing = grouped.get(task.project_id) ?? {
      project_id: task.project_id,
      title: task.project_title || task.project_id,
      total: 0,
      completed: 0,
      percent: 0,
    };
    existing.total += 1;
    if (task.status === 'completed') existing.completed += 1;
    grouped.set(task.project_id, existing);
  });

  return Array.from(grouped.values())
    .map((project) => {
      const projectTasks = tasks.filter((task) => task.project_id === project.project_id);
      return {
        ...project,
        percent: overallCompletion(projectTasks),
      };
    })
    .sort((a, b) => b.percent - a.percent);
}

export function recentProgressUpdates(tasks: TaskRecord[], limit = 8): ProgressUpdateWithTask[] {
  return tasks
    .flatMap((task) =>
      task.progress_updates.map((update) => ({ ...update, task_title: task.title })),
    )
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, limit);
}

export function priorityRank(priority: TaskPriority): number {
  const ranks: Record<TaskPriority, number> = { urgent: 0, high: 1, medium: 2, low: 3 };
  return ranks[priority];
}
