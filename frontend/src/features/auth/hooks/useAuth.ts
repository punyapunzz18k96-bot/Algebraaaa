import { useState, useCallback } from 'react';
import { authService, type LoginCredentials } from '../../../services/authService';
import type { UserRole } from '../../../types';
import { useSession } from './useSession';

export function useAuth() {
  const session = useSession();
  const user = session?.user ?? null;
  // Derived from storage so the banner appears as soon as the watcher clears an
  // expired/idle session, without keeping a second copy of this state.
  const sessionExpired = !session && authService.isSessionExpired();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);
    try {
      const nextSession = await authService.login(credentials);
      return nextSession.user;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Authentication failed.';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
  }, []);

  const hasRole = useCallback(
    (allowedRoles: UserRole[]) => (user ? allowedRoles.includes(user.role) : false),
    [user]
  );

  return {
    user,
    loading,
    error,
    sessionExpired,
    login,
    logout,
    hasRole,
    clearError: () => setError(null),
  };
}
