import axios, { AxiosError } from 'axios';
import type { UserRole } from '../types';

export type AccountStatus = 'ACTIVE' | 'PENDING' | 'INACTIVE' | 'SUSPENDED';
export type LoginPortalType = 'MEMBER' | 'ADMIN';

export interface AuthUser {
  user_id: string;
  usn: string;
  full_name: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  team_name?: string;
  section?: 'Frontend' | 'Backend' | 'Database';
}

export interface LoginCredentials {
  identifier: string;
  password: string;
  portalType?: LoginPortalType;
}

export interface AuthSession {
  token: string;
  expiresAt: string;
  lastActivityAt: number;
  portalType: LoginPortalType;
  user: AuthUser;
}

interface RateLimitState {
  attempts: number;
  lockedUntil: number | null;
}

const SESSION_KEY = 'club_tracker_session_v1';
const RATE_LIMIT_KEY = 'club_tracker_auth_attempts';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30 * 1000;
const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const PORTAL_ALLOWED_ROLES: Record<LoginPortalType, UserRole[]> = {
  MEMBER: ['MEMBER', 'TEAM_LEADER', 'PROJECT_MANAGER'],
  ADMIN: ['ADMIN', 'COORDINATOR'],
};

function sanitizeInput(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

function getRateLimitState(): RateLimitState {
  try {
    const raw = sessionStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return { attempts: 0, lockedUntil: null };
    return JSON.parse(raw) as RateLimitState;
  } catch {
    return { attempts: 0, lockedUntil: null };
  }
}

function setRateLimitState(state: RateLimitState): void {
  sessionStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(state));
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const session = authService.getSession();
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      authService.logout();
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      window.location.href = '/access-denied';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  getRemainingLockoutSeconds(): number {
    const state = getRateLimitState();
    if (!state.lockedUntil) return 0;
    const remaining = Math.ceil((state.lockedUntil - Date.now()) / 1000);
    if (remaining <= 0) {
      setRateLimitState({ attempts: 0, lockedUntil: null });
      return 0;
    }
    return remaining;
  },

  recordFailedAttempt(): void {
    const state = getRateLimitState();
    const nextAttempts = state.attempts + 1;
    if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
      setRateLimitState({
        attempts: nextAttempts,
        lockedUntil: Date.now() + LOCKOUT_DURATION_MS,
      });
    } else {
      setRateLimitState({ attempts: nextAttempts, lockedUntil: null });
    }
  },

  clearFailedAttempts(): void {
    sessionStorage.removeItem(RATE_LIMIT_KEY);
  },

  async login(credentials: LoginCredentials): Promise<AuthSession> {
    const lockoutSeconds = this.getRemainingLockoutSeconds();
    if (lockoutSeconds > 0) {
      throw new Error(`Too many failed attempts. Try again in ${lockoutSeconds} seconds.`);
    }

    const cleanIdentifier = sanitizeInput(credentials.identifier);
    const portal: LoginPortalType = credentials.portalType === 'ADMIN' ? 'ADMIN' : 'MEMBER';

    if (!cleanIdentifier || credentials.password.length < 8) {
      this.recordFailedAttempt();
      throw new Error('Invalid credentials. Password must be at least 8 characters.');
    }

    if (import.meta.env.VITE_USE_REAL_API === 'true') {
      try {
        const response = await apiClient.post<Omit<AuthSession, 'lastActivityAt' | 'portalType'>>(
          '/auth/login',
          {
            identifier: cleanIdentifier,
            password: credentials.password,
            portalType: portal,
          }
        );

        const userRole = response.data.user.role;
        if (!PORTAL_ALLOWED_ROLES[portal].includes(userRole)) {
          this.recordFailedAttempt();
          throw new Error('Your account role is not authorized for this login portal.');
        }

        const fullSession: AuthSession = {
          ...response.data,
          portalType: portal,
          lastActivityAt: Date.now(),
        };

        this.clearFailedAttempts();
        this.saveSession(fullSession);
        return fullSession;
      } catch (err) {
        this.recordFailedAttempt();
        throw err;
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 600));

    const idLower = cleanIdentifier.toLowerCase();
    let role: UserRole = 'MEMBER';

    if (portal === 'ADMIN') {
      if (!idLower.endsWith('@aiet.org.in')) {
        this.recordFailedAttempt();
        throw new Error('Admin login requires an official @aiet.org.in email.');
      }
      role = idLower.includes('coord') ? 'COORDINATOR' : 'ADMIN';
    } else {
      if (idLower.includes('admin') || idLower.includes('coord') || idLower.includes('ceo')) {
        this.recordFailedAttempt();
        throw new Error('Administrative and leadership accounts must sign in through the Admin portal.');
      }
      if (idLower.includes('pm') || idLower.includes('manager')) {
        role = 'PROJECT_MANAGER';
      } else if (idLower.includes('lead')) {
        role = 'TEAM_LEADER';
      } else {
        role = 'MEMBER';
      }
    }

    if (!PORTAL_ALLOWED_ROLES[portal].includes(role)) {
      this.recordFailedAttempt();
      throw new Error('Role mismatch for the selected login portal.');
    }

    const status: AccountStatus = idLower.includes('suspended')
      ? 'SUSPENDED'
      : idLower.includes('pending')
      ? 'PENDING'
      : idLower.includes('inactive')
      ? 'INACTIVE'
      : 'ACTIVE';

    const session: AuthSession = {
      token: `stub-jwt-${crypto.randomUUID ? crypto.randomUUID() : Date.now()}`,
      expiresAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
      lastActivityAt: Date.now(),
      portalType: portal,
      user: {
        user_id:
          role === 'ADMIN' || role === 'COORDINATOR'
            ? 'adm-001'
            : role === 'TEAM_LEADER' || role === 'PROJECT_MANAGER'
            ? 'lead-001'
            : 'usr-002',
        usn: portal === 'MEMBER' ? '4AI23CS002' : 'STAFF-001',
        full_name:
          role === 'COORDINATOR'
            ? 'Club Coordinator'
            : role === 'ADMIN'
            ? 'Club Admin / CEO'
            : role === 'PROJECT_MANAGER'
            ? 'Project Manager'
            : role === 'TEAM_LEADER'
            ? 'Team Leader'
            : 'Rishmitha',
        email: cleanIdentifier.includes('@') ? cleanIdentifier : `${cleanIdentifier}@aiet.org.in`,
        role,
        status,
        team_name: 'Team Algebra',
        section: 'Frontend',
      },
    };

    this.clearFailedAttempts();
    this.saveSession(session);
    return session;
  },

  saveSession(session: AuthSession): void {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  },

  touchActivity(): void {
    const session = this.getSession();
    if (session) {
      session.lastActivityAt = Date.now();
      this.saveSession(session);
    }
  },

  getSession(): AuthSession | null {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as AuthSession;

      if (
        !parsed.token ||
        !parsed.user?.role ||
        new Date(parsed.expiresAt).getTime() <= Date.now() ||
        Date.now() - (parsed.lastActivityAt || 0) > IDLE_TIMEOUT_MS
      ) {
        this.logout();
        return null;
      }

      return parsed;
    } catch {
      this.logout();
      return null;
    }
  },

  getCurrentUser(): AuthUser | null {
    return this.getSession()?.user ?? null;
  },

  isSessionExpired(): boolean {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    try {
      const parsed = JSON.parse(raw) as AuthSession;
      return (
        new Date(parsed.expiresAt).getTime() <= Date.now() ||
        Date.now() - (parsed.lastActivityAt || 0) > IDLE_TIMEOUT_MS
      );
    } catch {
      return true;
    }
  },

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
  },
};