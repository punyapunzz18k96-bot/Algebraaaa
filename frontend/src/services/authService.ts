import axios from 'axios';
import type { UserRole } from '../types';

export type AccountStatus = 'ACTIVE' | 'PENDING' | 'INACTIVE' | 'SUSPENDED';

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
  identifier: string; // Institutional Email or Student USN
  password: string;
}

export interface AuthSession {
  token: string;
  expiresAt: string;
  user: AuthUser;
}

const SESSION_KEY = 'club_tracker_session';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    if (import.meta.env.VITE_USE_REAL_API === 'true') {
      const response = await axios.post<AuthSession>(`${API_BASE_URL}/auth/login`, credentials);
      this.saveSession(response.data);
      return response.data;
    }

    // Simulated API latency until backend endpoint is connected
    await new Promise((resolve) => setTimeout(resolve, 600));

    if (!credentials.identifier.trim() || credentials.password.length < 6) {
      throw new Error('Invalid credentials. Check your email/USN and password.');
    }

    const idLower = credentials.identifier.toLowerCase();
    let role: UserRole = 'MEMBER';
    if (idLower.includes('admin')) role = 'ADMIN';
    else if (idLower.includes('pm') || idLower.includes('manager')) role = 'PROJECT_MANAGER';
    else if (idLower.includes('lead')) role = 'TEAM_LEADER';

    const status: AccountStatus = idLower.includes('suspended')
      ? 'SUSPENDED'
      : idLower.includes('pending')
      ? 'PENDING'
      : idLower.includes('inactive')
      ? 'INACTIVE'
      : 'ACTIVE';

    const session: AuthSession = {
      token: `stub-token-${Date.now()}`,
      expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
      user: {
        user_id: 'usr-002',
        usn: '4AI23CS002',
        full_name: 'Rishmitha',
        email: credentials.identifier.includes('@')
          ? credentials.identifier
          : `${credentials.identifier}@aiet.org.in`,
        role,
        status,
        team_name: 'Team Algebra',
        section: 'Frontend',
      },
    };

    this.saveSession(session);
    return session;
  },

  saveSession(session: AuthSession): void {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  },

  getSession(): AuthSession | null {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as AuthSession;
      if (new Date(parsed.expiresAt).getTime() <= Date.now()) {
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
      return new Date(parsed.expiresAt).getTime() <= Date.now();
    } catch {
      return true;
    }
  },

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
  },
};