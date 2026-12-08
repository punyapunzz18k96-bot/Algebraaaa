import { priorityChipClass, statusChipClass, statusLabel } from '../constants';
import { formatDate, isOverdue } from '../utils/taskHelpers';
import ProgressBar from './ProgressBar';
import type { TaskRecord } from '../types';

interface TaskTableProps {
  tasks: TaskRecord[];
  onOpen: (id: string) => void;
  compact?: boolean;
}

export default function TaskTable({ tasks, onOpen, compact = false }: TaskTableProps) {
  if (tasks.length === 0) {
    return <p className="py-6 text-center text-sm text-slate-500">No tasks to display.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            <th className="pb-2 pr-4 font-medium">Task</th>
            <th className="pb-2 pr-4 font-medium">Status</th>
            <th className="pb-2 pr-4 font-medium">Priority</th>
            <th className="pb-2 pr-4 font-medium">Assignee</th>
            <th className="pb-2 pr-4 font-medium">Due</th>
            <th className="pb-2 font-medium">Progress</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <tr key={task.task_id} className="group cursor-pointer hover:bg-slate-50">
              <td className="py-3 pr-4" onClick={() => onOpen(task.task_id)}>
                <p className="font-medium text-slate-800 group-hover:text-indigo-700">{task.title}</p>
                {!compact && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{task.project_title}</p>
                )}
                {isOverdue(task) && (
                  <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-700">
                    Overdue
                  </span>
                )}
              </td>
              <td className="py-3 pr-4" onClick={() => onOpen(task.task_id)}>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusChipClass(task.status)}`}>
                  {statusLabel(task.status)}
                </span>
              </td>
              <td className="py-3 pr-4" onClick={() => onOpen(task.task_id)}>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityChipClass(task.priority)}`}>
                  {task.priority}
                </span>
              </td>
              <td className="py-3 pr-4 text-slate-600" onClick={() => onOpen(task.task_id)}>
                {task.assignee_name || task.assigned_to || 'Unassigned'}
              </td>
              <td className="py-3 pr-4 text-slate-600" onClick={() => onOpen(task.task_id)}>
                {formatDate(task.due_date)}
              </td>
              <td className="py-3" onClick={() => onOpen(task.task_id)}>
                <div className="flex items-center gap-2">
                  <ProgressBar value={task.completion_percent} className="w-20" />
                  <span className="w-9 text-right text-xs font-semibold text-slate-600">
                    {task.completion_percent}%
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
