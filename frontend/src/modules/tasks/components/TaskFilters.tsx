import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../constants';
import type { TaskFilters, TaskMember, TaskProjectOption } from '../types';

interface TaskFiltersProps {
  filters: TaskFilters;
  onChange: (next: TaskFilters) => void;
  members: TaskMember[];
  projects: TaskProjectOption[];
  resultCount: number;
  onClear: () => void;
}

const selectClass =
  'rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-[#0a0a0a] outline-none focus:border-[#0a0a0a] focus:ring-2 focus:ring-[#0a0a0a]/15';

export default function TaskFiltersBar({
  filters,
  onChange,
  members,
  projects,
  resultCount,
  onClear,
}: TaskFiltersProps) {
  const update = <K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={filters.search}
            onChange={(event) => update('search', event.target.value)}
            placeholder="Search tasks, members or projects..."
            className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0a0a0a] outline-none focus:border-[#0a0a0a] focus:ring-2 focus:ring-[#0a0a0a]/15"
          />
        </label>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-wrap">
          <select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(event) => update('status', event.target.value as TaskFilters['status'])}
            className={selectClass}
          >
            <option value="all">All statuses</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by priority"
            value={filters.priority}
            onChange={(event) => update('priority', event.target.value as TaskFilters['priority'])}
            className={selectClass}
          >
            <option value="all">All priorities</option>
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by assignee"
            value={filters.assignee}
            onChange={(event) => update('assignee', event.target.value)}
            className={selectClass}
          >
            <option value="all">All members</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by project"
            value={filters.project}
            onChange={(event) => update('project', event.target.value)}
            className={selectClass}
          >
            <option value="all">All projects</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by flag"
            value={filters.flag}
            onChange={(event) => update('flag', event.target.value as TaskFilters['flag'])}
            className={selectClass}
          >
            <option value="all">All tasks</option>
            <option value="overdue">Overdue only</option>
            <option value="blocked">Blocked only</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 pt-3 text-xs text-neutral-500">
        <span className="inline-flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {resultCount} {resultCount === 1 ? 'task' : 'tasks'} shown
        </span>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 font-semibold text-[#0a0a0a] transition hover:bg-neutral-100"
        >
          <X className="h-3.5 w-3.5" />
          Clear filters
        </button>
      </div>
    </section>
  );
}
