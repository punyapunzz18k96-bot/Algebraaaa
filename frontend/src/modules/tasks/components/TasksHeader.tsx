import { FlaskConical, Plus, ShieldCheck } from 'lucide-react';
import { ROLE_LABELS, type SessionUser } from '../auth/roles';

interface TasksHeaderProps {
  onNew: () => void;
  demoMode: boolean;
  total: number;
  user: SessionUser;
  users: SessionUser[];
  onUserChange: (userId: string) => void;
  canCreateTask: boolean;
  scopeLabel: string;
}

export default function TasksHeader({
  onNew,
  demoMode,
  total,
  user,
  users,
  onUserChange,
  canCreateTask,
  scopeLabel,
}: TasksHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold text-slate-800">Tasks &amp; Progress</h2>
            {demoMode && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
                <FlaskConical className="h-3.5 w-3.5" />
                Demo data
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              {scopeLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Manage assignments, deadlines and daily progress for {total}{' '}
            {total === 1 ? 'task' : 'tasks'} visible to your role.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canCreateTask && (
            <button
              type="button"
              onClick={onNew}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              New task
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="font-semibold text-slate-800">{user.name}</span>
          <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700">
            {ROLE_LABELS[user.role]}
          </span>
          {user.team_name && <span className="text-xs text-slate-500">{user.team_name}</span>}
        </div>

        <label className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-medium">Mock logged-in user</span>
          <select
            value={user.user_id}
            onChange={(event) => onUserChange(event.target.value)}
            aria-label="Switch mock logged-in user"
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          >
            {users.map((option) => (
              <option key={option.user_id} value={option.user_id}>
                {ROLE_LABELS[option.role]} · {option.name}
                {option.team_name ? ` (${option.team_name})` : ''}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
