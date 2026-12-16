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
    { label: 'Total tasks', value: tasks.length, icon: ListTodo, tone: 'border border-neutral-200 bg-neutral-100 text-[#0a0a0a]' },
    { label: 'In progress', value: inProgress, icon: LoaderCircle, tone: 'border border-neutral-300 bg-neutral-200 text-[#0a0a0a]' },
    { label: 'Overdue', value: overdue, icon: AlertTriangle, tone: 'border border-[#0a0a0a] bg-neutral-100 text-[#0a0a0a]' },
    { label: 'Blocked', value: blocked, icon: Ban, tone: 'border-2 border-[#0a0a0a] bg-white text-[#0a0a0a]' },
    { label: 'Completed', value: completed, icon: CheckCircle2, tone: 'border border-[#0a0a0a] bg-[#0a0a0a] text-white' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {cards.map(({ label, value, icon: Icon, tone }) => (
        <div key={label} className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:border-[#0a0a0a]">
          <div className={`inline-flex rounded-lg p-2 ${tone}`}>
            <Icon className="h-4 w-4" />
          </div>
          <p className="font-display mt-3 text-2xl font-bold text-[#0a0a0a]">{value}</p>
          <p className="text-xs font-medium text-neutral-500">{label}</p>
        </div>
      ))}

      <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:border-[#0a0a0a]">
        <div className="inline-flex rounded-lg border border-[#0a0a0a] bg-[#0a0a0a] p-2 text-white">
          <Gauge className="h-4 w-4" />
        </div>
        <p className="font-display mt-3 text-2xl font-bold text-[#0a0a0a]">{percent}%</p>
        <p className="text-xs font-medium text-neutral-500">Avg. completion</p>
        <ProgressBar value={percent} className="mt-2" />
      </div>
    </div>
  );
}
