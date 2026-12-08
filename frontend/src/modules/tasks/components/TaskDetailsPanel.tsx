import { useEffect } from 'react';
import {
  AlertCircle,
  CalendarDays,
  Flag,
  Pencil,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';
import { priorityChipClass, STATUS_OPTIONS, statusChipClass, statusLabel } from '../constants';
import { formatDate } from '../utils/taskHelpers';
import CommentForm from './CommentForm';
import CommentList from './CommentList';
import ProgressPanel from './ProgressPanel';
import type {
  NewComment,
  NewProgressUpdate,
  TaskRecord,
  TaskStatus,
} from '../types';

interface TaskDetailsPanelProps {
  task: TaskRecord | null;
  loading: boolean;
  error: string | null;
  detailError: string | null;
  currentUserName: string;
  canEdit: boolean;
  canDelete: boolean;
  canUpdateStatus: boolean;
  canAddProgress: boolean;
  canComment: boolean;
  onClose: () => void;
  onEdit: (task: TaskRecord) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onAddComment: (id: string, input: NewComment) => Promise<void>;
  onAddProgress: (id: string, input: NewProgressUpdate) => Promise<void>;
}

export default function TaskDetailsPanel({
  task,
  loading,
  error,
  detailError,
  currentUserName,
  canEdit,
  canDelete,
  canUpdateStatus,
  canAddProgress,
  canComment,
  onClose,
  onEdit,
  onDelete,
  onStatusChange,
  onAddComment,
  onAddProgress,
}: TaskDetailsPanelProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!task && !loading && !error) return null;

  return (
    <div className="fixed inset-0 z-30 flex justify-end bg-slate-900/40" onMouseDown={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Task details"
        onMouseDown={(event) => event.stopPropagation()}
        className="h-full w-full max-w-xl overflow-y-auto bg-white shadow-xl"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">Task details</p>
            <h3 className="truncate text-lg font-semibold text-slate-800">
              {task?.title ?? 'Loading task...'}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {task && canEdit && (
              <button
                type="button"
                onClick={() => onEdit(task)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600"
                aria-label="Edit task"
              >
                <Pencil className="h-4 w-4" />
              </button>
            )}
            {task && canDelete && (
              <button
                type="button"
                onClick={() => onDelete(task.task_id)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
                aria-label="Delete task"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close task details"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {loading && !task ? (
          <div className="space-y-4 p-5">
            <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
            <div className="h-20 animate-pulse rounded bg-slate-100" />
            <div className="h-32 animate-pulse rounded bg-slate-100" />
          </div>
        ) : error && !task ? (
          <div className="m-5 rounded-lg bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
        ) : task ? (
          <div className="space-y-6 p-5">
            <p className="text-sm text-slate-600">{task.description || 'No description provided.'}</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Flag className="h-3.5 w-3.5" /> Status
                </p>
                {canUpdateStatus ? (
                  <select
                    value={task.status}
                    onChange={(event) =>
                      onStatusChange(task.task_id, event.target.value as TaskStatus)
                    }
                    aria-label="Update task status"
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${statusChipClass(task.status)}`}>
                    {statusLabel(task.status)}
                  </span>
                )}
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Flag className="h-3.5 w-3.5" /> Priority
                </p>
                <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${priorityChipClass(task.priority)}`}>
                  {task.priority}
                </span>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <UserRound className="h-3.5 w-3.5" /> Assignee
                </p>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  {task.assignee_name || task.assigned_to || 'Unassigned'}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <CalendarDays className="h-3.5 w-3.5" /> Deadline
                </p>
                <p className="mt-2 text-sm font-medium text-slate-800">{formatDate(task.due_date)}</p>
              </div>
            </div>

            {detailError && (
              <p className="flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
                <AlertCircle className="h-4 w-4" />
                {detailError}
              </p>
            )}

            <section className="rounded-xl border border-slate-200 p-4">
              <ProgressPanel
                key={task.task_id}
                task={task}
                canSubmit={canAddProgress}
                currentUserName={currentUserName}
                onSubmit={(input) => onAddProgress(task.task_id, input)}
              />
            </section>

            <section className="space-y-3 rounded-xl border border-slate-200 p-4">
              <div>
                <h4 className="text-sm font-semibold text-slate-800">Comments</h4>
                <p className="mt-0.5 text-xs text-slate-500">Discuss blockers and next steps with the team.</p>
              </div>
              <CommentList comments={task.comments} />
              {canComment && (
                <CommentForm
                  currentUserName={currentUserName}
                  onSubmit={(input) => onAddComment(task.task_id, input)}
                />
              )}
            </section>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
