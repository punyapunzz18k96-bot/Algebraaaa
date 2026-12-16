import { useCallback, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  CheckSquare,
  ClipboardList,
  Columns3,
  LayoutDashboard,
  RefreshCw,
  type LucideIcon,
} from 'lucide-react';
import { isMockMode } from '../api';
import {
  assignableMembers,
  canAddProgress,
  canComment,
  canCreateTask,
  canDeleteTask,
  canEditTask,
  canUpdateTaskStatus,
  isClubWide,
  isTeamScoped,
  visibilityScopeLabel,
  type SessionUser,
} from '../auth/roles';
import { toTaskSessionUser } from '../auth/sessionAdapter';
import { useSession } from '../../../features/auth/hooks/useSession';
import { TAB_ITEMS } from '../constants';
import { useProgress } from '../hooks/useProgress';
import { useTasks } from '../hooks/useTasks';
import { errorMessage } from '../utils/taskHelpers';
import KanbanBoard from './KanbanBoard';
import ProjectProgress from './ProjectProgress';
import ProgressBar from './ProgressBar';
import { ProgressHistory } from './ProgressPanel';
import StatCards from './StatCards';
import TaskDetailsPanel from './TaskDetailsPanel';
import TaskFiltersBar from './TaskFilters';
import TaskFormModal from './TaskFormModal';
import TaskTable from './TaskTable';
import TasksHeader from './TasksHeader';
import type { NewComment, NewProgressUpdate, TabKey, TaskDraft, TaskRecord, TaskStatus } from '../types';

const TAB_ICONS: Record<TabKey, LucideIcon> = {
  overview: LayoutDashboard,
  board: Columns3,
  list: ClipboardList,
  progress: BarChart3,
};

function StateCard({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center">
      <CheckSquare className="mx-auto h-7 w-7 text-neutral-300" />
      <p className="mt-3 font-semibold text-[#0a0a0a]">{title}</p>
      <p className="mt-1 text-sm text-neutral-500">{description}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800"
        >
          <RefreshCw className="h-4 w-4" />
          {action.label}
        </button>
      )}
    </div>
  );
}

function AttentionList({
  title,
  tasks,
  onOpen,
  badgeClass,
}: {
  title: string;
  tasks: TaskRecord[];
  onOpen: (id: string) => void;
  badgeClass: string;
}) {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-sm font-bold text-[#0a0a0a]">{title}</h3>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${badgeClass}`}>
          {tasks.length}
        </span>
      </div>
      {tasks.length === 0 ? (
        <p className="mt-3 text-sm text-neutral-500">Nothing needs attention here.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {tasks.slice(0, 5).map((task) => (
            <li key={task.task_id}>
              <button
                type="button"
                onClick={() => onOpen(task.task_id)}
                className="w-full cursor-pointer rounded-lg border border-neutral-100 px-3 py-2 text-left transition hover:border-[#0a0a0a] hover:bg-neutral-50"
              >
                <p className="truncate text-sm font-medium text-[#0a0a0a]">{task.title}</p>
                <p className="mt-0.5 text-xs text-neutral-400">
                  {task.assignee_name || task.assigned_to || 'Unassigned'} · {task.completion_percent}%
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function TasksPage() {
  const session = useSession();
  if (!session) return null; // MainLayout redirects unauthenticated users.

  return <TasksWorkspace user={toTaskSessionUser(session.user)} />;
}

function TasksWorkspace({ user }: { user: SessionUser }) {
  const {
    tasks,
    filteredTasks,
    members,
    projects,
    loading,
    error,
    reload,
    filters,
    setFilters,
    clearFilters,
    selectTask,
    detail,
    detailLoading,
    detailError,
    createTask,
    updateTask,
    deleteTask,
    updateStatus,
    addComment,
    addProgress,
  } = useTasks(user);

  const progress = useProgress(user, tasks);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskRecord | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const runAction = useCallback(async (action: () => Promise<unknown>) => {
    setActionError(null);
    try {
      await action();
    } catch (reason: unknown) {
      setActionError(errorMessage(reason));
    }
  }, []);

  const openCreate = () => {
    if (!canCreateTask(user)) {
      setActionError('Your role cannot create tasks.');
      return;
    }
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEdit = (task: TaskRecord) => {
    if (!canEditTask(user, task)) {
      setActionError('You can only edit tasks inside your own team.');
      return;
    }
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleSave = async (draft: TaskDraft) => {
    if (editingTask) {
      await updateTask(editingTask.task_id, draft);
    } else {
      await createTask(draft);
    }
    setFormOpen(false);
  };

  const handleDelete = (id: string) => {
    const target = tasks.find((task) => task.task_id === id);
    if (!target || !canDeleteTask(user, target)) {
      setActionError('Only the CEO or Director can delete tasks.');
      return;
    }
    if (!window.confirm('Delete this task? This cannot be undone.')) return;
    void runAction(async () => {
      await deleteTask(id);
      selectTask(null);
    });
  };

  const handleMove = (id: string, status: TaskStatus) => {
    const target = tasks.find((task) => task.task_id === id);
    if (!target || !canUpdateTaskStatus(user, target)) {
      setActionError('You cannot update the status of this task.');
      return;
    }
    void runAction(() => updateStatus(id, status));
  };

  const handleAddComment = (id: string, input: NewComment) => addComment(id, input);
  const handleAddProgress = (id: string, input: NewProgressUpdate) => addProgress(id, input);

  const scopeLabel = visibilityScopeLabel(user);
  const canCreate = canCreateTask(user);
  const progressTitle = isClubWide(user)
    ? 'Overall club progress'
    : isTeamScoped(user)
      ? `${user.team_name ?? 'Team'} progress`
      : 'My progress';

  const renderContent = () => {
    if (error) {
      return (
        <StateCard
          title="Could not load tasks"
          description={error}
          action={{ label: 'Try again', onClick: () => void reload() }}
        />
      );
    }

    if (loading) {
      return (
        <div className="space-y-4">
          <div className="h-24 animate-pulse rounded-xl bg-neutral-200/70" />
          <div className="h-64 animate-pulse rounded-xl bg-neutral-200/70" />
        </div>
      );
    }

    if (filteredTasks.length === 0) {
      return (
        <StateCard
          title="No tasks found"
          description="Try a different search or clear the active filters."
          action={{ label: 'Clear filters', onClick: clearFilters }}
        />
      );
    }

    if (activeTab === 'board') {
      return (
        <KanbanBoard
          tasks={filteredTasks}
          onOpen={selectTask}
          onMove={handleMove}
          canMove={(task) => canUpdateTaskStatus(user, task)}
        />
      );
    }

    if (activeTab === 'list') {
      return (
        <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <TaskTable tasks={filteredTasks} onOpen={selectTask} />
        </section>
      );
    }

    if (activeTab === 'progress') {
      return (
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-sm font-bold text-[#0a0a0a]">{progressTitle}</h3>
                <span className="text-sm font-bold text-[#0a0a0a]">{progress.completion}%</span>
              </div>
              <ProgressBar value={progress.completion} className="mt-3" />
              <p className="mt-2 text-xs text-neutral-500">
                Average completion across {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} in
                the {scopeLabel} scope.
              </p>
            </section>

            <ProjectProgress items={progress.projectProgress} />

            <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <h3 className="font-display text-sm font-bold text-[#0a0a0a]">Recent progress updates</h3>
              <div className="mt-4">
                <ProgressHistory updates={progress.recentUpdates} />
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <AttentionList
              title="Overdue tasks"
              tasks={progress.overdueTasks}
              onOpen={selectTask}
              badgeClass="border border-[#0a0a0a] bg-neutral-100 text-[#0a0a0a]"
            />
            <AttentionList
              title="Blocked tasks"
              tasks={progress.blockedTasks}
              onOpen={selectTask}
              badgeClass="border border-[#0a0a0a] bg-[#0a0a0a] text-white"
            />
          </div>
        </div>
      );
    }

    const recentTasks = [...filteredTasks]
      .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
      .slice(0, 5);

    return (
      <div className="space-y-6">
        <StatCards tasks={tasks} />
        <div className="grid gap-6 xl:grid-cols-3">
          <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-sm font-bold text-[#0a0a0a]">Recently updated</h3>
              <button
                type="button"
                onClick={() => setActiveTab('list')}
                className="cursor-pointer text-sm font-semibold text-[#0a0a0a] transition hover:underline"
              >
                View all
              </button>
            </div>
            <div className="mt-4">
              <TaskTable tasks={recentTasks} onOpen={selectTask} compact />
            </div>
          </section>

          <div className="space-y-6">
            <ProjectProgress items={progress.projectProgress} />
            <AttentionList
              title="Overdue"
              tasks={progress.overdueTasks}
              onOpen={selectTask}
              badgeClass="border border-[#0a0a0a] bg-neutral-100 text-[#0a0a0a]"
            />
            <AttentionList
              title="Blocked"
              tasks={progress.blockedTasks}
              onOpen={selectTask}
              badgeClass="border border-[#0a0a0a] bg-[#0a0a0a] text-white"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <TasksHeader
        onNew={openCreate}
        demoMode={isMockMode}
        total={tasks.length}
        user={user}
        canCreateTask={canCreate}
        scopeLabel={scopeLabel}
      />

      <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-1">
        {TAB_ITEMS.map((tab) => {
          const Icon = TAB_ICONS[tab.value];
          const active = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-t-lg px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'border-b-2 border-[#0a0a0a] text-[#0a0a0a]'
                  : 'text-neutral-500 hover:bg-neutral-100 hover:text-[#0a0a0a]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {actionError && (
        <div className="flex items-start justify-between gap-3 rounded-lg border-2 border-[#0a0a0a] bg-white px-4 py-3 text-sm font-medium text-[#0a0a0a]">
          <span className="inline-flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {actionError}
          </span>
          <button
            type="button"
            onClick={() => setActionError(null)}
            className="cursor-pointer font-semibold text-[#0a0a0a] hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <TaskFiltersBar
        filters={filters}
        onChange={setFilters}
        members={members}
        projects={projects}
        resultCount={filteredTasks.length}
        onClear={clearFilters}
      />

      {renderContent()}

      {formOpen && (
        <TaskFormModal
          key={editingTask?.task_id ?? 'new'}
          task={editingTask}
          members={assignableMembers(user, members)}
          projects={projects}
          onClose={() => setFormOpen(false)}
          onSave={handleSave}
        />
      )}

      <TaskDetailsPanel
        task={detail}
        loading={detailLoading}
        error={detailError}
        detailError={detailError}
        currentUserName={user.name}
        canEdit={detail ? canEditTask(user, detail) : false}
        canDelete={detail ? canDeleteTask(user, detail) : false}
        canUpdateStatus={detail ? canUpdateTaskStatus(user, detail) : false}
        canAddProgress={detail ? canAddProgress(user, detail) : false}
        canComment={detail ? canComment(user, detail) : false}
        onClose={() => selectTask(null)}
        onEdit={openEdit}
        onDelete={handleDelete}
        onStatusChange={handleMove}
        onAddComment={handleAddComment}
        onAddProgress={handleAddProgress}
      />
    </div>
  );
}
