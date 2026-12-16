import { useMemo } from 'react';
import {
  visibleProgressUpdates,
  type SessionUser,
} from '../auth/roles';
import {
  computeProjectProgress,
  isBlocked,
  isOverdue,
  overallCompletion,
} from '../utils/taskHelpers';
import type { TaskRecord } from '../types';

/** Aggregates are computed from the already role-scoped task list. */
export function useProgress(user: SessionUser, tasks: TaskRecord[]) {
  const projectProgress = useMemo(() => computeProjectProgress(tasks), [tasks]);
  const recentUpdates = useMemo(
    () => visibleProgressUpdates(user, tasks),
    [user, tasks],
  );
  const overdueTasks = useMemo(() => tasks.filter(isOverdue), [tasks]);
  const blockedTasks = useMemo(() => tasks.filter(isBlocked), [tasks]);
  const completion = useMemo(() => overallCompletion(tasks), [tasks]);

  return {
    projectProgress,
    recentUpdates,
    overdueTasks,
    blockedTasks,
    completion,
  };
}
