import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Gauge,
  ListTodo,
  LoaderCircle,
} from 'lucide-react';
import { isBlocked, isOverdue } from '../utils/taskHelpers';
import ProgressBar from './ProgressBar';
import type { TaskRecord } from '../types';

interface StatCardsProps {
  tasks: TaskRecord[];
}

export default function StatCards({ tasks }: StatCardsProps) {
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const inProgress = tasks.filter((task) => task.status === 'in_progress').length;
  const overdue = tasks.filter(isOverdue).length;
  const blocked = tasks.filter(isBlocked).length;
  const percent = tasks.length
    ? Math.round(tasks.reduce((sum, task) => sum + task.completion_percent, 0) / tasks.length)
    : 0;

  const cards = [
    { label: 'Total tasks', value: tasks.length, icon: ListTodo, tone: 'bg-slate-100 text-slate-600' },
    { label: 'In progress', value: inProgress, icon: LoaderCircle, tone: 'bg-indigo-100 text-indigo-600' },
    { label: 'Overdue', value: overdue, icon: AlertTriangle, tone: 'bg-amber-100 text-amber-600' },
    { label: 'Blocked', value: blocked, icon: Ban, tone: 'bg-rose-100 text-rose-600' },
    { label: 'Completed', value: completed, icon: CheckCircle2, tone: 'bg-emerald-100 text-emerald-600' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {cards.map(({ label, value, icon: Icon, tone }) => (
        <div key={label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className={`inline-flex rounded-lg p-2 ${tone}`}>
            <Icon className="h-4 w-4" />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
          <p className="text-xs font-medium text-slate-500">{label}</p>
        </div>
      ))}

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="inline-flex rounded-lg bg-indigo-100 p-2 text-indigo-600">
          <Gauge className="h-4 w-4" />
        </div>
        <p className="mt-3 text-2xl font-bold text-slate-800">{percent}%</p>
        <p className="text-xs font-medium text-slate-500">Avg. completion</p>
        <ProgressBar value={percent} className="mt-2" />
      </div>
    </div>
  );
}
