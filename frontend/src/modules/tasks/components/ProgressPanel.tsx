import { useState, type FormEvent } from 'react';
import { Clock3, Lock, Plus } from 'lucide-react';
import { clampPercent, errorMessage, formatDateTime } from '../utils/taskHelpers';
import ProgressBar from './ProgressBar';
import type { NewProgressUpdate, ProgressUpdate, TaskRecord } from '../types';

interface ProgressPanelProps {
  task: TaskRecord;
  onSubmit: (input: NewProgressUpdate) => Promise<void>;
  busy?: boolean;
  canSubmit: boolean;
  currentUserName: string;
}

export default function ProgressPanel({
  task,
  onSubmit,
  busy = false,
  canSubmit,
  currentUserName,
}: ProgressPanelProps) {
  const [note, setNote] = useState('');
  const [percent, setPercent] = useState(task.completion_percent);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!note.trim()) return;

    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        note,
        completion_percent: percent,
        created_by: currentUserName,
      });
      setPercent(clampPercent(percent));
      setNote('');
    } catch (reason: unknown) {
      setError(errorMessage(reason));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">Current completion</span>
          <span className="font-semibold text-indigo-600">{task.completion_percent}%</span>
        </div>
        <ProgressBar value={task.completion_percent} className="mt-2" />
      </div>

      {canSubmit ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-slate-800">Add daily update</h4>
            <span className="text-xs text-slate-400">Each entry is saved separately</span>
          </div>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            aria-label="Progress note"
            placeholder="What did you work on today?"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
          <div className="grid gap-2 sm:grid-cols-[1fr_120px_auto]">
            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              Updating as <span className="ml-1 font-semibold text-slate-800">{currentUserName}</span>
            </div>
            <input
              type="number"
              min={0}
              max={100}
              value={percent}
              onChange={(event) => setPercent(Number(event.target.value))}
              aria-label="Completion percentage"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
            <button
              type="submit"
              disabled={submitting || busy || !note.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Plus className="h-4 w-4" />
              {submitting ? 'Saving...' : 'Add update'}
            </button>
          </div>
          {error && <p className="text-xs text-rose-600">{error}</p>}
        </form>
      ) : (
        <p className="flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
          <Lock className="h-3.5 w-3.5" />
          You can view this progress but cannot submit updates for it.
        </p>
      )}

      <div>
        <h4 className="mb-3 text-sm font-semibold text-slate-800">Progress history</h4>
        <ProgressHistory updates={task.progress_updates} />
      </div>
    </div>
  );
}

export function ProgressHistory({
  updates,
  emptyLabel = 'No progress updates recorded yet.',
}: {
  updates: Array<ProgressUpdate & { task_title?: string }>;
  emptyLabel?: string;
}) {
  if (updates.length === 0) {
    return <p className="text-sm text-slate-500">{emptyLabel}</p>;
  }

  return (
    <ol className="space-y-4 border-l border-slate-200 pl-4">
      {updates.map((item) => (
        <li key={item.update_id} className="relative">
          <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full border-2 border-white bg-indigo-500" />
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                <Clock3 className="h-3.5 w-3.5" />
                {item.completion_percent}% complete
              </span>
              <span className="text-xs text-slate-400">{formatDateTime(item.created_at)}</span>
            </div>
            {item.task_title && (
              <p className="mt-1 text-xs font-medium text-slate-700">{item.task_title}</p>
            )}
            <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{item.note}</p>
            <p className="mt-1 text-xs text-slate-400">by {item.created_by}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
