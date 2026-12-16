import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../constants';
import { clampPercent, errorMessage, localDate } from '../utils/taskHelpers';
import type { TaskDraft, TaskMember, TaskProjectOption, TaskRecord } from '../types';

interface TaskFormModalProps {
  task: TaskRecord | null;
  members: TaskMember[];
  projects: TaskProjectOption[];
  onClose: () => void;
  onSave: (draft: TaskDraft) => Promise<void>;
}

const fieldClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100';

function toDraft(task: TaskRecord): TaskDraft {
  return {
    title: task.title,
    description: task.description,
    project_id: task.project_id,
    project_title: task.project_title,
    assigned_to: task.assigned_to,
    assignee_name: task.assignee_name,
    team_id: task.team_id,
    team_name: task.team_name,
    status: task.status,
    priority: task.priority,
    due_date: task.due_date,
    completion_percent: task.completion_percent,
  };
}

function emptyDraft(projects: TaskProjectOption[], members: TaskMember[]): TaskDraft {
  return {
    title: '',
    description: '',
    project_id: projects[0]?.id ?? '',
    project_title: projects[0]?.title ?? '',
    assigned_to: members[0]?.id ?? '',
    assignee_name: members[0]?.name ?? '',
    team_id: members[0]?.team_id ?? '',
    team_name: members[0]?.team_name ?? '',
    status: 'pending',
    priority: 'medium',
    due_date: localDate(7),
    completion_percent: 0,
  };
}

export default function TaskFormModal({
  task,
  members,
  projects,
  onClose,
  onSave,
}: TaskFormModalProps) {
  const [draft, setDraft] = useState<TaskDraft>(() =>
    task ? toDraft(task) : emptyDraft(projects, members),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const update = <K extends keyof TaskDraft>(key: K, value: TaskDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const handleMemberChange = (id: string) => {
    const member = members.find((item) => item.id === id);
    setDraft((current) => ({
      ...current,
      assigned_to: id,
      assignee_name: member?.name ?? id,
      team_id: member?.team_id ?? '',
      team_name: member?.team_name ?? '',
    }));
  };

  const handleProjectChange = (id: string) => {
    const project = projects.find((item) => item.id === id);
    setDraft((current) => ({
      ...current,
      project_id: id,
      project_title: project?.title ?? id,
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.project_id || !draft.assigned_to || !draft.due_date) {
      setError('Title, project, assignee and deadline are required.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await onSave({
        ...draft,
        title: draft.title.trim(),
        description: draft.description.trim(),
        completion_percent: clampPercent(draft.completion_percent),
      });
    } catch (reason: unknown) {
      setError(errorMessage(reason));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl"
      >
        <form onSubmit={handleSubmit}>
          <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h3 id="task-form-title" className="text-lg font-semibold text-slate-800">
                {task ? 'Edit task' : 'Create task'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Set the owner, priority and deadline for this task.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close task form"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-slate-600">Title</span>
              <input
                type="text"
                value={draft.title}
                onChange={(event) => update('title', event.target.value)}
                className={fieldClass}
                placeholder="e.g. Prepare workshop slides"
              />
            </label>

            <label className="sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-slate-600">Description</span>
              <textarea
                value={draft.description}
                onChange={(event) => update('description', event.target.value)}
                rows={3}
                className={fieldClass}
                placeholder="Add a short description..."
              />
            </label>

            <label>
              <span className="mb-1 block text-xs font-medium text-slate-600">Project</span>
              <select
                value={draft.project_id}
                onChange={(event) => handleProjectChange(event.target.value)}
                className={fieldClass}
              >
                {projects.length === 0 && <option value="">No projects available</option>}
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.title}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="mb-1 block text-xs font-medium text-slate-600">Assign to</span>
              <select
                value={draft.assigned_to}
                onChange={(event) => handleMemberChange(event.target.value)}
                className={fieldClass}
              >
                {members.length === 0 && <option value="">No members available</option>}
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                    {member.team_name ? ` — ${member.team_name}` : ''}
                  </option>
                ))}
              </select>
              <span className="mt-1 block text-[11px] text-slate-400">
                Only members your role is allowed to assign are listed.
              </span>
            </label>

            <label>
              <span className="mb-1 block text-xs font-medium text-slate-600">Status</span>
              <select
                value={draft.status}
                onChange={(event) => update('status', event.target.value as TaskDraft['status'])}
                className={fieldClass}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="mb-1 block text-xs font-medium text-slate-600">Priority</span>
              <select
                value={draft.priority}
                onChange={(event) => update('priority', event.target.value as TaskDraft['priority'])}
                className={fieldClass}
              >
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="mb-1 block text-xs font-medium text-slate-600">Deadline</span>
              <input
                type="date"
                value={draft.due_date}
                onChange={(event) => update('due_date', event.target.value)}
                className={fieldClass}
              />
            </label>

            <label>
              <span className="mb-1 block text-xs font-medium text-slate-600">Completion (%)</span>
              <input
                type="number"
                min={0}
                max={100}
                value={draft.completion_percent}
                onChange={(event) => update('completion_percent', Number(event.target.value))}
                className={fieldClass}
              />
            </label>
          </div>

          {error && (
            <p className="mx-5 mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
          )}

          <footer className="flex justify-end gap-2 border-t border-slate-200 px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
