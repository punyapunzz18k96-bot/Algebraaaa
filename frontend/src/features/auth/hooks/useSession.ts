import { useSyncExternalStore } from 'react';
import { authService, subscribeSession } from '../../../services/authService';

/**
 * Live view of the current auth session. Components re-render when the user
 * signs in/out or when an idle/expired session is cleared by the watcher.
 */
export function useSession() {
  return useSyncExternalStore(
    subscribeSession,
    () => authService.getSession(),
    () => null
  );
}
