import { useState, useEffect, useCallback } from 'react';
import { authService, type AuthUser, type LoginCredentials } from '../../../services/authService';
import type { UserRole } from '../../../types';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [sessionExpired, setSessionExpired] = useState<boolean>(() => authService.isSessionExpired());
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const handleActivity = () => authService.touchActivity();
    window.addEventListener('click', handleActivity);
    window.addEventListener('keydown', handleActivity);

    const interval = setInterval(() => {
      if (!authService.getSession()) {
        setUser(null);
        setSessionExpired(true);
      }
    }, 15_000);

    return () => {
      window.removeEventListener('click', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      clearInterval(interval);
    };
  }, [user]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);
    setSessionExpired(false);
    try {
      const session = await authService.login(credentials);
      setUser(session.user);
      return session.user;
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
    setUser(null);
  }, []);

  const hasRole = useCallback(
    (allowedRoles: UserRole[]) => (user ? allowedRoles.includes(user.role) : false),
    [user]
  );

  return { user, loading, error, sessionExpired, login, logout, hasRole, clearError: () => setError(null) };
}