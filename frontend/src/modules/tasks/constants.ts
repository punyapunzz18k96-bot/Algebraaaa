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
  { value: 'pending', label: 'Pending', chip: 'border border-neutral-300 bg-neutral-100 text-neutral-700', dot: 'bg-neutral-400' },
  { value: 'in_progress', label: 'In Progress', chip: 'border border-neutral-400 bg-neutral-200 text-[#0a0a0a]', dot: 'bg-neutral-700' },
  { value: 'blocked', label: 'Blocked', chip: 'border-2 border-[#0a0a0a] bg-white text-[#0a0a0a] font-bold', dot: 'bg-[#0a0a0a]' },
  { value: 'overdue', label: 'Overdue', chip: 'border border-[#0a0a0a] bg-neutral-100 text-[#0a0a0a] font-semibold', dot: 'bg-neutral-800' },
  { value: 'completed', label: 'Completed', chip: 'border border-[#0a0a0a] bg-[#0a0a0a] text-white', dot: 'bg-[#0a0a0a]' },
];

export const PRIORITY_OPTIONS: Array<{
  value: TaskPriority;
  label: string;
  chip: string;
}> = [
  { value: 'low', label: 'Low', chip: 'border border-neutral-200 bg-neutral-50 text-neutral-600' },
  { value: 'medium', label: 'Medium', chip: 'border border-neutral-300 bg-neutral-100 text-neutral-800' },
  { value: 'high', label: 'High', chip: 'border border-neutral-400 bg-neutral-200 text-[#0a0a0a] font-semibold' },
  { value: 'urgent', label: 'Urgent', chip: 'border border-[#0a0a0a] bg-[#0a0a0a] text-white font-semibold' },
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
  STATUS_OPTIONS.find((option) => option.value === status)?.chip ?? 'border border-neutral-300 bg-neutral-100 text-neutral-700';

export const statusDotClass = (status: TaskStatus): string =>
  STATUS_OPTIONS.find((option) => option.value === status)?.dot ?? 'bg-neutral-400';

export const priorityLabel = (priority: TaskPriority): string =>
  PRIORITY_OPTIONS.find((option) => option.value === priority)?.label ?? priority;

export const priorityChipClass = (priority: TaskPriority): string =>
  PRIORITY_OPTIONS.find((option) => option.value === priority)?.chip ?? 'border border-neutral-200 bg-neutral-50 text-neutral-600';
