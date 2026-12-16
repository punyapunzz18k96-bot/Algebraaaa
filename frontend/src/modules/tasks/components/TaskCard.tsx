import type { DragEvent } from 'react';
import { CalendarDays, MessageSquare, UserRound } from 'lucide-react';
import { priorityChipClass, statusChipClass, statusLabel } from '../constants';
import { formatDate, isOverdue } from '../utils/taskHelpers';
import ProgressBar from './ProgressBar';
import type { TaskRecord } from '../types';

interface TaskCardProps {
  task: TaskRecord;
  onOpen: (id: string) => void;
  draggable?: boolean;
  onDragStart?: (event: DragEvent<HTMLDivElement>) => void;
}

export default function TaskCard({ task, onOpen, draggable = false, onDragStart }: TaskCardProps) {
  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      className={`rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:border-[#0a0a0a] hover:shadow-md ${
        draggable ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
    >
      <button type="button" onClick={() => onOpen(task.task_id)} className="w-full text-left">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-[#0a0a0a]">{task.title}</p>
          {isOverdue(task) && (
            <span className="shrink-0 rounded-full border border-[#0a0a0a] bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0a0a0a]">
              Overdue
            </span>
          )}
        </div>

        <p className="mt-1 line-clamp-2 text-xs text-neutral-500">{task.description || 'No description.'}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusChipClass(task.status)}`}>
            {statusLabel(task.status)}
          </span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityChipClass(task.priority)}`}>
            {task.priority}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1">
            <UserRound className="h-3.5 w-3.5" />
            {task.assignee_name || task.assigned_to || 'Unassigned'}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(task.due_date)}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <ProgressBar value={task.completion_percent} className="flex-1" />
          <span className="w-9 text-right text-xs font-semibold text-neutral-700">
            {task.completion_percent}%
          </span>
        </div>

        {task.comments.length > 0 && (
          <p className="mt-3 inline-flex items-center gap-1 text-xs text-neutral-400">
            <MessageSquare className="h-3.5 w-3.5" />
            {task.comments.length} {task.comments.length === 1 ? 'comment' : 'comments'}
          </p>
        )}
      </button>
    </div>
  );
}
