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
    <div className="fixed inset-0 z-30 flex justify-end bg-black/50 backdrop-blur-[1px]" onMouseDown={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Task details"
        onMouseDown={(event) => event.stopPropagation()}
        className="h-full w-full max-w-xl overflow-y-auto border-l border-neutral-200 bg-white shadow-2xl"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-neutral-200 bg-white px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">Task details</p>
            <h3 className="font-display truncate text-lg font-bold text-[#0a0a0a]">
              {task?.title ?? 'Loading task...'}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {task && canEdit && (
              <button
                type="button"
                onClick={() => onEdit(task)}
                className="cursor-pointer rounded-lg border border-neutral-300 p-2 text-neutral-600 transition hover:border-[#0a0a0a] hover:text-[#0a0a0a]"
                aria-label="Edit task"
              >
                <Pencil className="h-4 w-4" />
              </button>
            )}
            {task && canDelete && (
              <button
                type="button"
                onClick={() => onDelete(task.task_id)}
                className="cursor-pointer rounded-lg border border-neutral-300 p-2 text-neutral-600 transition hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                aria-label="Delete task"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close task details"
              className="cursor-pointer rounded-lg p-2 text-neutral-400 transition hover:bg-neutral-100 hover:text-[#0a0a0a]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {loading && !task ? (
          <div className="space-y-4 p-5">
            <div className="h-4 w-1/3 animate-pulse rounded bg-neutral-200" />
            <div className="h-20 animate-pulse rounded bg-neutral-100" />
            <div className="h-32 animate-pulse rounded bg-neutral-100" />
          </div>
        ) : error && !task ? (
          <div className="m-5 rounded-lg border-2 border-[#0a0a0a] bg-white p-4 text-sm font-medium text-[#0a0a0a]">{error}</div>
        ) : task ? (
          <div className="space-y-6 p-5">
            <p className="text-sm text-neutral-600">{task.description || 'No description provided.'}</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <Flag className="h-3.5 w-3.5" /> Status
                </p>
                {canUpdateStatus ? (
                  <select
                    value={task.status}
                    onChange={(event) =>
                      onStatusChange(task.task_id, event.target.value as TaskStatus)
                    }
                    aria-label="Update task status"
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-white px-2 py-1.5 text-xs font-medium text-[#0a0a0a] outline-none focus:border-[#0a0a0a] focus:ring-2 focus:ring-[#0a0a0a]/15"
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
              <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <Flag className="h-3.5 w-3.5" /> Priority
                </p>
                <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${priorityChipClass(task.priority)}`}>
                  {task.priority}
                </span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <UserRound className="h-3.5 w-3.5" /> Assignee
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0a0a0a]">
                  {task.assignee_name || task.assigned_to || 'Unassigned'}
                </p>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <CalendarDays className="h-3.5 w-3.5" /> Deadline
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0a0a0a]">{formatDate(task.due_date)}</p>
              </div>
            </div>

            {detailError && (
              <p className="flex items-center gap-2 rounded-lg border-2 border-[#0a0a0a] bg-white p-3 text-sm font-medium text-[#0a0a0a]">
                <AlertCircle className="h-4 w-4" />
                {detailError}
              </p>
            )}

            <section className="rounded-xl border border-neutral-200 p-4">
              <ProgressPanel
                key={task.task_id}
                task={task}
                canSubmit={canAddProgress}
                currentUserName={currentUserName}
                onSubmit={(input) => onAddProgress(task.task_id, input)}
              />
            </section>

            <section className="space-y-3 rounded-xl border border-neutral-200 p-4">
              <div>
                <h4 className="font-display text-sm font-bold text-[#0a0a0a]">Comments</h4>
                <p className="mt-0.5 text-xs text-neutral-500">Discuss blockers and next steps with the team.</p>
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
