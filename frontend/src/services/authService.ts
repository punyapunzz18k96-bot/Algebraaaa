import axios, { AxiosError } from 'axios';
import type { UserRole } from '../types';

export type AccountStatus = 'ACTIVE' | 'PENDING' | 'INACTIVE' | 'SUSPENDED';
export type LoginPortalType = 'MEMBER' | 'ADMIN';

export type Section = 'Frontend' | 'Backend' | 'Database';

export interface AuthUser {
  user_id: string;
  usn: string;
  full_name: string;
  username?: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  team_name?: string;
  section?: Section;
  /** Directory id used by the Tasks module. Supplied by the backend or demo seed. */
  member_id?: string;
  /** Team id used by the Tasks module. Null/undefined for club-wide roles. */
  team_id?: string | null;
}

export interface LoginCredentials {
  identifier: string;
  password: string;
  portalType?: LoginPortalType;
}

export interface RegisterPayload {
  full_name: string;
  username: string;
  email: string;
  section: Section;
  role: UserRole;
  password: string;
}

export interface AuthSession {
  token: string;
  expiresAt: string;
  lastActivityAt: number;
  portalType: LoginPortalType;
  user: AuthUser;
}

interface RateLimitState {
  identifier: string;
  attempts: number;
  lockedUntil: number | null;
}

const SESSION_KEY = 'club_tracker_session_v1';
const EXPIRED_KEY = 'club_tracker_session_expired';
const RATE_LIMIT_KEY = 'club_tracker_auth_attempts';
const REGISTERED_ACCOUNTS_KEY = 'club_tracker_registered_accounts_v1';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30 * 1000;
const SESSION_TTL_MS = 4 * 60 * 60 * 1000;
const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const MAX_IDENTIFIER_LENGTH = 254;
const MAX_PASSWORD_LENGTH = 128;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * Real authentication is used when explicitly configured. Mock authentication is
 * only available during local development or when a deployment explicitly opts in
 * — it must never be the silent default in a production build.
 */
const USE_REAL_API = import.meta.env.VITE_USE_REAL_API === 'true';
const MOCK_AUTH_ENABLED =
  import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_AUTH === 'true';

const PORTAL_ALLOWED_ROLES: Record<LoginPortalType, UserRole[]> = {
  MEMBER: ['MEMBER', 'TEAM_LEADER', 'PROJECT_MANAGER'],
  ADMIN: ['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR'],
};

const VALID_ROLES: readonly UserRole[] = [
  'ADMIN',
  'CEO',
  'DIRECTOR',
  'COORDINATOR',
  'PROJECT_MANAGER',
  'TEAM_LEADER',
  'MEMBER',
];

const VALID_STATUSES: readonly AccountStatus[] = [
  'ACTIVE',
  'PENDING',
  'INACTIVE',
  'SUSPENDED',
];

function sanitizeInput(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

function isUserRole(value: unknown): value is UserRole {
  return typeof value === 'string' && (VALID_ROLES as readonly string[]).includes(value);
}

function isAccountStatus(value: unknown): value is AccountStatus {
  return typeof value === 'string' && (VALID_STATUSES as readonly string[]).includes(value);
}

function portalForRole(role: UserRole): LoginPortalType {
  return PORTAL_ALLOWED_ROLES.ADMIN.includes(role) ? 'ADMIN' : 'MEMBER';
}

function createToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `demo-${crypto.randomUUID()}`;
  }
  return `demo-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function buildSession(user: AuthUser): AuthSession {
  return {
    token: createToken(),
    expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
    lastActivityAt: Date.now(),
    portalType: portalForRole(user.role),
    user,
  };
}

// ---------------------------------------------------------------------------
// Demo accounts
//
// These replace the previous "role from username substring" behaviour. Each
// account has an explicit role, status, directory id and team so the Tasks
// module can consume a real identity instead of its own mock session.
// ---------------------------------------------------------------------------
const DEMO_PASSWORD = 'Demo@1234';

interface DemoAccount {
  identifier: string;
  username?: string;
  password: string;
  user: AuthUser;
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    identifier: 'ceo@ipdc.dev',
    username: 'ceo',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-ceo',
      usn: 'STAFF-CEO',
      full_name: 'Ananya Rao',
      email: 'ceo@ipdc.dev',
      role: 'CEO',
      status: 'ACTIVE',
      team_name: 'IPDC',
      section: 'Frontend',
      member_id: 'member-ceo',
      team_id: null,
    },
  },
  {
    identifier: 'director@ipdc.dev',
    username: 'director',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-director',
      usn: 'STAFF-DIR',
      full_name: 'Vikram Shah',
      email: 'director@ipdc.dev',
      role: 'DIRECTOR',
      status: 'ACTIVE',
      team_name: 'IPDC',
      section: 'Backend',
      member_id: 'member-director',
      team_id: null,
    },
  },
  {
    identifier: 'admin@ipdc.dev',
    username: 'admin',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'adm-001',
      usn: 'STAFF-ADM',
      full_name: 'Club Admin',
      email: 'admin@ipdc.dev',
      role: 'ADMIN',
      status: 'ACTIVE',
      team_name: 'IPDC',
      section: 'Frontend',
      member_id: 'member-admin',
      team_id: null,
    },
  },
  {
    identifier: 'coordinator@ipdc.dev',
    username: 'coordinator',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'coord-001',
      usn: 'STAFF-COORD',
      full_name: 'Club Coordinator',
      email: 'coordinator@ipdc.dev',
      role: 'COORDINATOR',
      status: 'ACTIVE',
      team_name: 'IPDC',
      section: 'Database',
      member_id: 'member-coordinator',
      team_id: null,
    },
  },
  {
    identifier: 'pm@ipdc.dev',
    username: 'pm',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-pm-web',
      usn: '4AI23CS003',
      full_name: 'Rohan Patel',
      email: 'pm@ipdc.dev',
      role: 'PROJECT_MANAGER',
      status: 'ACTIVE',
      team_name: 'Web Team',
      section: 'Frontend',
      member_id: 'member-3',
      team_id: 'team-web',
    },
  },
  {
    identifier: 'lead@ipdc.dev',
    username: 'lead',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-lead-web',
      usn: '4AI23CS004',
      full_name: 'Rohan Patel',
      email: 'lead@ipdc.dev',
      role: 'TEAM_LEADER',
      status: 'ACTIVE',
      team_name: 'Web Team',
      section: 'Frontend',
      member_id: 'member-3',
      team_id: 'team-web',
    },
  },
  {
    identifier: 'member@ipdc.dev',
    username: 'member',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-member-aisha',
      usn: '4AI23CS002',
      full_name: 'Aisha Khan',
      email: 'member@ipdc.dev',
      role: 'MEMBER',
      status: 'ACTIVE',
      team_name: 'Web Team',
      section: 'Frontend',
      member_id: 'member-2',
      team_id: 'team-web',
    },
  },
  {
    identifier: 'outreach@ipdc.dev',
    username: 'outreach',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-member-daniel',
      usn: '4AI23CS005',
      full_name: 'Daniel Lee',
      email: 'outreach@ipdc.dev',
      role: 'MEMBER',
      status: 'ACTIVE',
      team_name: 'Outreach Team',
      section: 'Backend',
      member_id: 'member-5',
      team_id: 'team-outreach',
    },
  },
  {
    identifier: 'pending@ipdc.dev',
    username: 'pending',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-pending',
      usn: '4AI23CS099',
      full_name: 'Pending Applicant',
      email: 'pending@ipdc.dev',
      role: 'MEMBER',
      status: 'PENDING',
      team_name: 'IPDC',
      section: 'Frontend',
      member_id: 'member-pending',
      team_id: null,
    },
  },
  {
    identifier: 'suspended@ipdc.dev',
    username: 'suspended',
    password: DEMO_PASSWORD,
    user: {
      user_id: 'user-suspended',
      usn: '4AI23CS098',
      full_name: 'Suspended Member',
      email: 'suspended@ipdc.dev',
      role: 'MEMBER',
      status: 'SUSPENDED',
      team_name: 'IPDC',
      section: 'Frontend',
      member_id: 'member-suspended',
      team_id: null,
    },
  },
];

function readRegisteredAccounts(): DemoAccount[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(REGISTERED_ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DemoAccount =>
        Boolean(
          item &&
            typeof item.identifier === 'string' &&
            typeof item.password === 'string' &&
            item.user &&
            isUserRole(item.user.role) &&
            isAccountStatus(item.user.status)
        )
    );
  } catch {
    return [];
  }
}

function writeRegisteredAccounts(accounts: DemoAccount[]): void {
  try {
    localStorage.setItem(REGISTERED_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota or blocked storage errors.
  }
}

let diskSyncPromise: Promise<void> | null = null;

/** Migrate any browser-local accounts onto the dev server's disk store once per session. */
async function ensureLocalAccountsSyncedToDisk(): Promise<void> {
  if (typeof window === 'undefined' || USE_REAL_API || !MOCK_AUTH_ENABLED) return;
  const local = readRegisteredAccounts();
  if (local.length === 0) return;
  if (!diskSyncPromise) {
    diskSyncPromise = fetch('/__local-auth/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accounts: local }),
    })
      .then(() => undefined)
      .catch(() => {
        diskSyncPromise = null;
      });
  }
  await diskSyncPromise;
}

if (typeof window !== 'undefined' && !USE_REAL_API && MOCK_AUTH_ENABLED) {
  void ensureLocalAccountsSyncedToDisk();
}

// ---------------------------------------------------------------------------
// Rate limiting (client-side UX only — the backend must enforce real limits)
// ---------------------------------------------------------------------------
function getRateLimitState(identifier: string): RateLimitState {
  const empty: RateLimitState = { identifier, attempts: 0, lockedUntil: null };
  try {
    const raw = sessionStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as RateLimitState;
    if (!parsed || parsed.identifier !== identifier) return empty;
    return {
      identifier,
      attempts: Number(parsed.attempts) || 0,
      lockedUntil: typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : null,
    };
  } catch {
    return empty;
  }
}

function setRateLimitState(state: RateLimitState): void {
  try {
    sessionStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(state));
  } catch {
    // Storage is optional; failing to persist only disables the local lockout.
  }
}

// ---------------------------------------------------------------------------
// Session storage
// ---------------------------------------------------------------------------
let cachedSession: AuthSession | null = null;
let cachedRaw: string | null = null;
let watcher: number | null = null;
const listeners = new Set<() => void>();

function isValidSession(session: AuthSession | null): session is AuthSession {
  if (!session) return false;
  if (typeof session.token !== 'string' || session.token.length === 0) return false;
  if (!session.user || !isUserRole(session.user.role)) return false;
  if (!isAccountStatus(session.user.status)) return false;
  const expiresAt = new Date(session.expiresAt).getTime();
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;
  if (Date.now() - (session.lastActivityAt || 0) > IDLE_TIMEOUT_MS) return false;
  return true;
}

function parseSession(raw: string | null): AuthSession | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as AuthSession;
    return isValidSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function notify(): void {
  listeners.forEach((listener) => listener());
}

function expireSession(): void {
  try {
    sessionStorage.setItem(EXPIRED_KEY, '1');
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage failures.
  }
  cachedSession = null;
  cachedRaw = null;
  notify();
}

function ensureWatcher(): void {
  if (watcher !== null || typeof window === 'undefined') return;
  watcher = window.setInterval(() => {
    let raw: string | null;
    try {
      raw = sessionStorage.getItem(SESSION_KEY);
    } catch {
      return;
    }
    if (raw && !parseSession(raw)) {
      expireSession();
    }
  }, 15_000);
}

/** Subscribe to session changes (used by React's useSyncExternalStore). */
export function subscribeSession(listener: () => void): () => void {
  listeners.add(listener);
  ensureWatcher();
  return () => {
    listeners.delete(listener);
  };
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  // The backend may authenticate with cookies in addition to the bearer token.
  withCredentials: true,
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
    const status = error.response?.status;
    const requestUrl = error.config?.url ?? '';
    const isLoginRequest = requestUrl.includes('/auth/login');
    const currentPath = typeof window === 'undefined' ? '' : window.location.pathname;

    if (status === 401 && !isLoginRequest && currentPath !== '/login') {
      authService.logout();
      window.location.href = '/login';
    } else if (status === 403 && currentPath !== '/access-denied') {
      window.location.href = '/access-denied';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  getRemainingLockoutSeconds(identifier = ''): number {
    const state = getRateLimitState(identifier);
    if (!state.lockedUntil) return 0;
    const remaining = Math.ceil((state.lockedUntil - Date.now()) / 1000);
    if (remaining <= 0) {
      setRateLimitState({ identifier, attempts: 0, lockedUntil: null });
      return 0;
    }
    return remaining;
  },

  recordFailedAttempt(identifier = ''): void {
    if (!identifier) return;
    const state = getRateLimitState(identifier);
    const nextAttempts = state.attempts + 1;
    if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
      setRateLimitState({
        identifier,
        attempts: nextAttempts,
        lockedUntil: Date.now() + LOCKOUT_DURATION_MS,
      });
    } else {
      setRateLimitState({ identifier, attempts: nextAttempts, lockedUntil: null });
    }
  },

  clearFailedAttempts(identifier = ''): void {
    try {
      sessionStorage.removeItem(RATE_LIMIT_KEY);
    } catch {
      // Ignore storage failures.
    }
    void identifier;
  },

  async login(credentials: LoginCredentials): Promise<AuthSession> {
    const cleanIdentifier = sanitizeInput(credentials.identifier);
    const lockoutSeconds = this.getRemainingLockoutSeconds(cleanIdentifier);
    if (lockoutSeconds > 0) {
      throw new Error(`Too many failed attempts. Try again in ${lockoutSeconds} seconds.`);
    }

    if (
      !cleanIdentifier ||
      cleanIdentifier.length > MAX_IDENTIFIER_LENGTH ||
      credentials.password.length < 8 ||
      credentials.password.length > MAX_PASSWORD_LENGTH
    ) {
      this.recordFailedAttempt(cleanIdentifier || 'unknown');
      throw new Error('Invalid credentials. Check your username and password.');
    }

    if (USE_REAL_API) {
      try {
        const response = await apiClient.post<Omit<AuthSession, 'lastActivityAt' | 'portalType'>>(
          '/auth/login',
          {
            identifier: cleanIdentifier,
            password: credentials.password,
          }
        );

        const user = response.data.user;
        if (!user || !isUserRole(user.role) || !isAccountStatus(user.status)) {
          throw new Error('The server returned an invalid user profile.');
        }

        const fullSession: AuthSession = {
          ...response.data,
          portalType: portalForRole(user.role),
          lastActivityAt: Date.now(),
        };

        this.clearFailedAttempts(cleanIdentifier);
        this.saveSession(fullSession);
        return fullSession;
      } catch (err) {
        // Only genuine credential rejections should count towards the local
        // lockout; network/5xx failures must not lock users out.
        if (
          axios.isAxiosError(err) &&
          err.response &&
          err.response.status >= 400 &&
          err.response.status < 500
        ) {
          this.recordFailedAttempt(cleanIdentifier);
        }
        throw err;
      }
    }

    if (!MOCK_AUTH_ENABLED) {
      throw new Error(
        'Authentication is not configured. Set VITE_USE_REAL_API=true to use the backend.'
      );
    }

    await ensureLocalAccountsSyncedToDisk();

    const idLower = cleanIdentifier.toLowerCase();
    const localAccounts = readRegisteredAccounts();
    const allAccounts = [...localAccounts, ...DEMO_ACCOUNTS];
    const matchedLocal = allAccounts.find(
      (candidate) =>
        (candidate.identifier.toLowerCase() === idLower ||
          candidate.user.email?.toLowerCase() === idLower ||
          candidate.username?.toLowerCase() === idLower ||
          candidate.user.username?.toLowerCase() === idLower) &&
        candidate.password === credentials.password
    );

    let matchedUser: AuthUser | null = matchedLocal ? matchedLocal.user : null;

    if (!matchedUser) {
      // Check persistent disk-backed account store (survives port/browser/storage resets).
      try {
        const res = await fetch('/__local-auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identifier: cleanIdentifier,
            password: credentials.password,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as { user?: AuthUser };
          if (data.user && isUserRole(data.user.role) && isAccountStatus(data.user.status)) {
            matchedUser = data.user;
          }
        }
      } catch {
        // Ignore network errors if running without Vite dev middleware.
      }
    }

    if (!matchedUser) {
      this.recordFailedAttempt(cleanIdentifier);
      throw new Error('Invalid username or password.');
    }

    const session = buildSession(matchedUser);
    this.clearFailedAttempts(cleanIdentifier);
    this.saveSession(session);
    return session;
  },

  async register(payload: RegisterPayload): Promise<AuthUser> {
    const fullName = sanitizeInput(payload.full_name);
    const username = sanitizeInput(payload.username).toLowerCase();
    const email = sanitizeInput(payload.email).toLowerCase();

    if (!isUserRole(payload.role)) {
      throw new Error('Please choose a valid portal role.');
    }

    if (USE_REAL_API) {
      const response = await apiClient.post<{ user?: AuthUser } | AuthUser>('/auth/register', {
        full_name: fullName,
        username,
        email,
        section: payload.section,
        role: payload.role,
        password: payload.password,
      });
      const user =
        'user' in response.data && response.data.user
          ? response.data.user
          : (response.data as AuthUser);
      if (!user || !isUserRole(user.role)) {
        throw new Error('The server returned an invalid registration profile.');
      }
      return user;
    }

    if (!MOCK_AUTH_ENABLED) {
      throw new Error(
        'Registration is not configured. Set VITE_USE_REAL_API=true to use the backend.'
      );
    }

    await ensureLocalAccountsSyncedToDisk();

    const localAccounts = readRegisteredAccounts();
    const existing = [...localAccounts, ...DEMO_ACCOUNTS];
    const conflict = existing.find(
      (acct) =>
        acct.identifier.toLowerCase() === email ||
        acct.user.email?.toLowerCase() === email ||
        (username !== '' &&
          (acct.username?.toLowerCase() === username ||
            acct.user.username?.toLowerCase() === username))
    );
    if (conflict) {
      throw new Error('An account with that username or email already exists.');
    }

    let createdUser: AuthUser | null = null;
    try {
      const res = await fetch('/__local-auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          username,
          email,
          section: payload.section,
          role: payload.role,
          password: payload.password,
        }),
      });
      if (res.status >= 400 && res.status < 500 && res.status !== 404) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(
          body.error || 'An account with that username or email already exists.'
        );
      }
      if (res.ok) {
        const body = (await res.json()) as { user?: AuthUser };
        if (body.user && isUserRole(body.user.role)) {
          createdUser = body.user;
        }
      }
    } catch (err) {
      if (
        err instanceof Error &&
        (err.message.includes('already exists') || err.message.includes('required'))
      ) {
        throw err;
      }
      // Fall back to browser localStorage when served statically without Vite middleware.
    }

    if (!createdUser) {
      const isClubWideRole = PORTAL_ALLOWED_ROLES.ADMIN.includes(payload.role);
      const userId = `reg-${Date.now().toString(36)}`;
      createdUser = {
        user_id: userId,
        usn: isClubWideRole ? `STAFF-${payload.role.slice(0, 3)}` : 'IPDC-REG',
        full_name: fullName,
        username,
        email,
        role: payload.role,
        status: 'ACTIVE',
        team_name: isClubWideRole ? 'IPDC' : `${payload.section} Team`,
        section: payload.section,
        member_id: userId,
        team_id: isClubWideRole ? null : 'team-web',
      };
    }

    const nextAccounts: DemoAccount[] = [
      ...localAccounts,
      {
        identifier: email,
        username,
        password: payload.password,
        user: createdUser,
      },
    ];
    writeRegisteredAccounts(nextAccounts);
    this.clearFailedAttempts();
    return createdUser;
  },

  saveSession(session: AuthSession): void {
    if (!isValidSession(session)) {
      throw new Error('Refusing to store an invalid or expired session.');
    }
    const serialized = JSON.stringify(session);
    try {
      sessionStorage.setItem(SESSION_KEY, serialized);
      sessionStorage.removeItem(EXPIRED_KEY);
    } catch {
      throw new Error('The browser blocked session storage; sign-in cannot continue.');
    }
    cachedRaw = serialized;
    cachedSession = session;
    notify();
  },

  touchActivity(): void {
    const session = this.getSession();
    if (!session) return;
    session.lastActivityAt = Date.now();
    try {
      const serialized = JSON.stringify(session);
      sessionStorage.setItem(SESSION_KEY, serialized);
      cachedRaw = serialized;
      cachedSession = session;
    } catch {
      // Ignore storage failures; the in-memory session remains usable.
    }
  },

  getSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    let raw: string | null;
    try {
      raw = sessionStorage.getItem(SESSION_KEY);
    } catch {
      return null;
    }

    if (raw === cachedRaw && cachedSession !== null) {
      return isValidSession(cachedSession) ? cachedSession : null;
    }

    cachedRaw = raw;
    cachedSession = parseSession(raw);
    return cachedSession;
  },

  getCurrentUser(): AuthUser | null {
    return this.getSession()?.user ?? null;
  },

  isSessionExpired(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(EXPIRED_KEY) === '1';
    } catch {
      return false;
    }
  },

  clearExpiredFlag(): void {
    try {
      sessionStorage.removeItem(EXPIRED_KEY);
    } catch {
      // Ignore storage failures.
    }
  },

  logout(): void {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(EXPIRED_KEY);
    } catch {
      // Ignore storage failures.
    }
    cachedRaw = null;
    cachedSession = null;
    notify();
  },

  /** True when mock authentication is active (development/demo builds only). */
  isMockAuthEnabled(): boolean {
    return !USE_REAL_API && MOCK_AUTH_ENABLED;
  },
};
