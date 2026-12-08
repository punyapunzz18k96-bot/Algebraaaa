import { useCallback, useEffect, useState } from 'react';
import { tasksApi } from '../api';
import {
  canViewTask,
  redactTaskForUser,
  type SessionUser,
} from '../auth/roles';
import { errorMessage } from '../utils/taskHelpers';
import type { TaskRecord } from '../types';

interface DetailState {
  id: string | null;
  task: TaskRecord | null;
  error: string | null;
}

export function useTaskDetails(taskId: string | null, user: SessionUser) {
  const [state, setState] = useState<DetailState>({ id: null, task: null, error: null });

  useEffect(() => {
    if (!taskId) return;

    let active = true;
    tasksApi
      .get(taskId)
      .then((data) => {
        if (!active) return;
        if (!canViewTask(user, data)) {
          setState({
            id: taskId,
            task: null,
            error: 'You do not have access to this task.',
          });
          return;
        }
        setState({ id: taskId, task: redactTaskForUser(user, data), error: null });
      })
      .catch((reason: unknown) => {
        if (active) setState({ id: taskId, task: null, error: errorMessage(reason) });
      });

    return () => {
      active = false;
    };
  }, [taskId, user]);

  const isCurrent = taskId !== null && state.id === taskId;
  const task = isCurrent ? state.task : null;
  const error = isCurrent ? state.error : null;
  const loading = taskId !== null && !isCurrent;

  const replace = useCallback(
    (next: TaskRecord) => {
      const safe = redactTaskForUser(user, next);
      setState((current) =>
        current.id === safe.task_id ? { ...current, task: safe, error: null } : current,
      );
    },
    [user],
  );

  return { task, loading, error, replace };
}
