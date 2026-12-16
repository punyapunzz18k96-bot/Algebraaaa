import { useCallback, useEffect, useMemo, useState } from 'react';
import { tasksApi } from '../api';
import {
  assignableMembers,
  canAddProgress,
  canAssignToTeam,
  canComment,
  canCreateTask,
  canDeleteTask,
  canEditTask,
  canUpdateTaskStatus,
  canViewTask,
  redactTaskForUser,
  visibleTasks,
  type SessionUser,
} from '../auth/roles';
import { defaultFilters } from '../constants';
import {
  deriveMembers,
  deriveProjects,
  errorMessage,
  filterTasks,
} from '../utils/taskHelpers';
import { useTaskDetails } from './useTaskDetails';
import type {
  NewComment,
  NewProgressUpdate,
  TaskDraft,
  TaskFilters,
  TaskRecord,
  TaskStatus,
} from '../types';

const denied = (message: string) => new Error(message);

export function useTasks(user: SessionUser) {
  const [sourceTasks, setSourceTasks] = useState<TaskRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TaskFilters>(defaultFilters);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  /** Everything the UI consumes is already scoped and redacted for this user. */
  const tasks = useMemo(
    () => visibleTasks(user, sourceTasks).map((task) => redactTaskForUser(user, task)),
    [sourceTasks, user],
  );

  const {
    task: detail,
    loading: detailLoading,
    error: detailError,
    replace: replaceDetail,
  } = useTaskDetails(selectedTaskId, user);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setSourceTasks(await tasksApi.list());
    } catch (reason: unknown) {
      setError(errorMessage(reason));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void load();
    });
    return () => {
      cancelled = true;
    };
  }, [load, user.user_id]);

  const refreshTask = useCallback(
    async (id: string) => {
      const fresh = await tasksApi.get(id);
      if (!canViewTask(user, fresh)) {
        throw denied('You do not have access to this task.');
      }
      const safe = redactTaskForUser(user, fresh);
      setSourceTasks((current) =>
        current.map((task) => (task.task_id === id ? safe : task)),
      );
      replaceDetail(fresh);
      return safe;
    },
    [replaceDetail, user],
  );

  const members = useMemo(() => deriveMembers(tasks), [tasks]);
  const projects = useMemo(() => deriveProjects(tasks), [tasks]);

  const createTask = useCallback(
    async (draft: TaskDraft) => {
      if (!canCreateTask(user)) {
        throw denied('Your role cannot create tasks.');
      }
      if (!canAssignToTeam(user, draft.team_id)) {
        throw denied('You can only assign tasks to members of your own team.');
      }
      const created = await tasksApi.create(draft);
      setSourceTasks((current) => [created, ...current]);
      return created;
    },
    [user],
  );

  const updateTask = useCallback(
    async (id: string, patch: Partial<TaskDraft>) => {
      const target = sourceTasks.find((task) => task.task_id === id);
      if (!target || !canViewTask(user, target)) {
        throw denied('You do not have access to this task.');
      }
      if (!canEditTask(user, target)) {
        throw denied('Your role cannot edit this task.');
      }
      if (patch.team_id !== undefined && !canAssignToTeam(user, patch.team_id)) {
        throw denied('Project Managers can assign tasks only inside their own team.');
      }
      if (patch.assigned_to !== undefined) {
        const allowedMembers = assignableMembers(user, members);
        const nextMember = allowedMembers.find((member) => member.id === patch.assigned_to);
        if (!nextMember) {
          throw denied('You can only assign this task to a member you can manage.');
        }
        if (patch.team_id !== undefined && nextMember.team_id !== patch.team_id) {
          throw denied('The assignee does not belong to the selected team.');
        }
      }

      const updated = await tasksApi.update(id, patch);
      setSourceTasks((current) =>
        current.map((task) => (task.task_id === id ? updated : task)),
      );
      replaceDetail(updated);
      return updated;
    },
    [members, replaceDetail, sourceTasks, user],
  );

  const deleteTask = useCallback(
    async (id: string) => {
      const target = sourceTasks.find((task) => task.task_id === id);
      if (!target || !canDeleteTask(user, target)) {
        throw denied('Only the CEO or Director can delete tasks.');
      }
      await tasksApi.remove(id);
      setSourceTasks((current) => current.filter((task) => task.task_id !== id));
      setSelectedTaskId((current) => (current === id ? null : current));
    },
    [sourceTasks, user],
  );

  const updateStatus = useCallback(
    async (id: string, status: TaskStatus) => {
      const target = sourceTasks.find((task) => task.task_id === id);
      if (!target || !canUpdateTaskStatus(user, target)) {
        throw denied('You cannot update the status of this task.');
      }
      const patch: Partial<TaskDraft> =
        status === 'completed' ? { status, completion_percent: 100 } : { status };
      const updated = await tasksApi.update(id, patch);
      setSourceTasks((current) =>
        current.map((task) => (task.task_id === id ? updated : task)),
      );
      replaceDetail(updated);
    },
    [replaceDetail, sourceTasks, user],
  );

  const addComment = useCallback(
    async (id: string, input: NewComment) => {
      const target = sourceTasks.find((task) => task.task_id === id);
      if (!target || !canComment(user, target)) {
        throw denied('You cannot comment on this task.');
      }
      await tasksApi.addComment(id, { ...input, author: user.name });
      await refreshTask(id);
    },
    [refreshTask, sourceTasks, user],
  );

  const addProgress = useCallback(
    async (id: string, input: NewProgressUpdate) => {
      const target = sourceTasks.find((task) => task.task_id === id);
      if (!target || !canAddProgress(user, target)) {
        throw denied('You cannot submit progress for this task.');
      }
      await tasksApi.addProgressUpdate(id, {
        ...input,
        created_by: user.name,
        created_by_member_id: user.member_id,
        team_id: target.team_id,
      });
      await refreshTask(id);
    },
    [refreshTask, sourceTasks, user],
  );

  const clearFilters = useCallback(() => setFilters(defaultFilters), []);

  const filteredTasks = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);

  const selectTask = useCallback(
    (id: string | null) => {
      if (id === null) {
        setSelectedTaskId(null);
        return;
      }
      const target = tasks.find((task) => task.task_id === id);
      if (target && canViewTask(user, target)) setSelectedTaskId(id);
    },
    [tasks, user],
  );

  return {
    tasks,
    filteredTasks,
    members,
    projects,
    loading,
    error,
    reload: load,
    filters,
    setFilters,
    clearFilters,
    selectedTaskId,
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
  };
}
