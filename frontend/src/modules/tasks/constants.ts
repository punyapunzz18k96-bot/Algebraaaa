import type { TabKey, TaskFilters, TaskPriority, TaskStatus } from './types';

export const TAB_ITEMS = [
  { value: 'overview', label: 'Overview' },
  { value: 'board', label: 'Board' },
  { value: 'list', label: 'List' },
  { value: 'progress', label: 'Progress' },
] as const satisfies ReadonlyArray<{ value: TabKey; label: string }>;

export const STATUS_OPTIONS: Array<{
  value: TaskStatus;
  label: string;
  chip: string;
  dot: string;
}> = [
  { value: 'pending', label: 'Pending', chip: 'bg-slate-100 text-slate-700', dot: 'bg-slate-400' },
  { value: 'in_progress', label: 'In Progress', chip: 'bg-indigo-100 text-indigo-700', dot: 'bg-indigo-500' },
  { value: 'blocked', label: 'Blocked', chip: 'bg-rose-100 text-rose-700', dot: 'bg-rose-500' },
  { value: 'overdue', label: 'Overdue', chip: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  { value: 'completed', label: 'Completed', chip: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
];

export const PRIORITY_OPTIONS: Array<{
  value: TaskPriority;
  label: string;
  chip: string;
}> = [
  { value: 'low', label: 'Low', chip: 'bg-slate-100 text-slate-600' },
  { value: 'medium', label: 'Medium', chip: 'bg-sky-100 text-sky-700' },
  { value: 'high', label: 'High', chip: 'bg-amber-100 text-amber-700' },
  { value: 'urgent', label: 'Urgent', chip: 'bg-rose-100 text-rose-700' },
];

/** Board mirrors the workflow statuses from the shared Task type, including overdue. */
export const BOARD_COLUMNS = STATUS_OPTIONS;

export const defaultFilters: TaskFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  assignee: 'all',
  project: 'all',
  flag: 'all',
};

export const statusLabel = (status: TaskStatus): string =>
  STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;

export const statusChipClass = (status: TaskStatus): string =>
  STATUS_OPTIONS.find((option) => option.value === status)?.chip ?? 'bg-slate-100 text-slate-700';

export const statusDotClass = (status: TaskStatus): string =>
  STATUS_OPTIONS.find((option) => option.value === status)?.dot ?? 'bg-slate-400';

export const priorityLabel = (priority: TaskPriority): string =>
  PRIORITY_OPTIONS.find((option) => option.value === priority)?.label ?? priority;

export const priorityChipClass = (priority: TaskPriority): string =>
  PRIORITY_OPTIONS.find((option) => option.value === priority)?.chip ?? 'bg-slate-100 text-slate-600';
