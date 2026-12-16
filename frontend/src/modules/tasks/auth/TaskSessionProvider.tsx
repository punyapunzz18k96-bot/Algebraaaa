import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_MOCK_USER_ID,
  findMockUser,
  MOCK_USERS,
} from './mockSession';
import type { SessionUser } from './roles';
import { TaskSessionContext, type TaskSessionValue } from './taskSessionContext';

const STORAGE_KEY = 'club-tracker.mock-session-user';

function readStoredUserId(): string {
  if (typeof window === 'undefined') return DEFAULT_MOCK_USER_ID;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_MOCK_USER_ID;
  } catch {
    return DEFAULT_MOCK_USER_ID;
  }
}

interface TaskSessionProviderProps {
  children: ReactNode;
  /**
   * When real authentication is connected, pass the session user here.
   * The demo switcher is hidden from the data layer either way.
   */
  initialUser?: SessionUser;
}

export function TaskSessionProvider({ children, initialUser }: TaskSessionProviderProps) {
  const [selectedUserId, setSelectedUserId] = useState<string>(() =>
    initialUser?.user_id ?? readStoredUserId(),
  );

  const user = useMemo(() => {
    if (initialUser) return initialUser;
    return findMockUser(selectedUserId) ?? findMockUser(DEFAULT_MOCK_USER_ID) ?? MOCK_USERS[0];
  }, [initialUser, selectedUserId]);

  useEffect(() => {
    if (initialUser) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, user.user_id);
    } catch {
      // Storage is optional; the in-memory session still works.
    }
  }, [initialUser, user.user_id]);

  const setUserId = useCallback((userId: string) => {
    if (findMockUser(userId)) setSelectedUserId(userId);
  }, []);

  const value = useMemo<TaskSessionValue>(
    () => ({ user, users: MOCK_USERS, setUserId }),
    [setUserId, user],
  );

  return (
    <TaskSessionContext.Provider value={value}>{children}</TaskSessionContext.Provider>
  );
}
