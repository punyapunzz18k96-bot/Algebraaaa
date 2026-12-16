import { createContext, useContext } from 'react';
import type { SessionUser } from './roles';

export interface TaskSessionValue {
  /** The authenticated user shape the module consumes. */
  user: SessionUser;
  /** Demo-only list used by the role switcher. */
  users: SessionUser[];
  setUserId: (userId: string) => void;
}

export const TaskSessionContext = createContext<TaskSessionValue | null>(null);

export function useTaskSession(): TaskSessionValue {
  const context = useContext(TaskSessionContext);
  if (!context) {
    throw new Error('useTaskSession must be used inside TaskSessionProvider.');
  }
  return context;
}
