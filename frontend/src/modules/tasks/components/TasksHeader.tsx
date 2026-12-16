import { FlaskConical, Plus, ShieldCheck } from 'lucide-react';
import { ROLE_LABELS, type SessionUser } from '../auth/roles';

interface TasksHeaderProps {
  onNew: () => void;
  demoMode: boolean;
  total: number;
  user: SessionUser;
  canCreateTask: boolean;
  scopeLabel: string;
}

export default function TasksHeader({
  onNew,
  demoMode,
  total,
  user,
  canCreateTask,
  scopeLabel,
}: TasksHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-2xl font-bold text-[#0a0a0a]">Tasks &amp; Progress</h2>
            {demoMode && (
              <span className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-800">
                <FlaskConical className="h-3.5 w-3.5" />
                Demo data
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full border border-[#0a0a0a] bg-[#0a0a0a] px-2.5 py-1 text-xs font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
              {scopeLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-neutral-500">
            Manage assignments, deadlines and daily progress for {total}{' '}
            {total === 1 ? 'task' : 'tasks'} visible to your role.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canCreateTask && (
            <button
              type="button"
              onClick={onNew}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0a0a0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
            >
              <Plus className="h-4 w-4" />
              New task
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <span className="font-semibold text-[#0a0a0a]">{user.name}</span>
          <span className="rounded-full border border-[#0a0a0a] bg-[#0a0a0a] px-2.5 py-0.5 text-xs font-semibold text-white">
            {ROLE_LABELS[user.role]}
          </span>
          {user.team_name && <span className="text-xs text-neutral-500">{user.team_name}</span>}
        </div>
        <span className="text-xs text-neutral-500">
          Signed in with your portal account. Task visibility is scoped to your role.
        </span>
      </div>
    </div>
  );
}
