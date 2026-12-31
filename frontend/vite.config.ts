import crypto from 'node:crypto';
import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin, type Connect } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_ACCOUNTS_FILE = path.resolve(__dirname, 'ipdc-accounts.json.local');

const RESERVED_DEMO_IDENTIFIERS = new Set([
  'ceo@ipdc.dev',
  'ceo',
  'director@ipdc.dev',
  'director',
  'admin@ipdc.dev',
  'admin',
  'coordinator@ipdc.dev',
  'coordinator',
  'pm@ipdc.dev',
  'pm',
  'lead@ipdc.dev',
  'lead',
  'member@ipdc.dev',
  'member',
  'outreach@ipdc.dev',
  'outreach',
  'pending@ipdc.dev',
  'pending',
  'suspended@ipdc.dev',
  'suspended',
]);

const VALID_ROLES = new Set([
  'ADMIN',
  'CEO',
  'DIRECTOR',
  'COORDINATOR',
  'PROJECT_MANAGER',
  'TEAM_LEADER',
  'MEMBER',
]);

const ADMIN_ROLES = new Set(['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR']);
const VALID_SECTIONS = new Set(['Frontend', 'Backend', 'Database']);
const VALID_STATUSES = new Set(['ACTIVE', 'PENDING', 'INACTIVE', 'SUSPENDED']);

interface StoredUserProfile {
  user_id: string;
  usn: string;
  full_name: string;
  username?: string;
  email: string;
  role: string;
  status: string;
  team_name?: string;
  section?: string;
  member_id?: string;
  team_id?: string | null;
}

interface StoredAccountRecord {
  identifier: string;
  username?: string;
  passwordHash: string;
  user: StoredUserProfile;
  createdAt: string;
}

function sanitizeText(value: unknown): string {
  return typeof value === 'string' ? value.replace(/[<>]/g, '').trim() : '';
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, keyHex] = parts;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function readStoredAccounts(): StoredAccountRecord[] {
  try {
    if (!fs.existsSync(LOCAL_ACCOUNTS_FILE)) return [];
    const raw = fs.readFileSync(LOCAL_ACCOUNTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredAccountRecord =>
        Boolean(
          item &&
            typeof item.identifier === 'string' &&
            typeof item.passwordHash === 'string' &&
            item.user &&
            VALID_ROLES.has(item.user.role) &&
            VALID_STATUSES.has(item.user.status)
        )
    );
  } catch {
    return [];
  }
}

function writeStoredAccounts(accounts: StoredAccountRecord[]): void {
  const tmpFile = `${LOCAL_ACCOUNTS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(accounts, null, 2), 'utf8');
  fs.renameSync(tmpFile, LOCAL_ACCOUNTS_FILE);
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > 65536) {
        reject(new Error('Request payload too large.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? (JSON.parse(text) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, statusCode: number, body: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function buildUserFromPayload(payload: {
  full_name: string;
  username: string;
  email: string;
  section: string;
  role: string;
}): StoredUserProfile {
  const isClubWide = ADMIN_ROLES.has(payload.role);
  const userId = `reg-${Date.now().toString(36)}-${crypto.randomBytes(2).toString('hex')}`;
  return {
    user_id: userId,
    usn: isClubWide ? `STAFF-${payload.role.slice(0, 3)}` : 'IPDC-REG',
    full_name: payload.full_name,
    username: payload.username,
    email: payload.email,
    role: payload.role,
    status: 'ACTIVE',
    team_name: isClubWide ? 'IPDC' : `${payload.section} Team`,
    section: payload.section,
    member_id: userId,
    team_id: isClubWide ? null : 'team-web',
  };
}

function findConflict(
  accounts: StoredAccountRecord[],
  emailLower: string,
  usernameLower: string
): boolean {
  if (RESERVED_DEMO_IDENTIFIERS.has(emailLower)) return true;
  if (usernameLower && RESERVED_DEMO_IDENTIFIERS.has(usernameLower)) return true;
  return accounts.some(
    (acct) =>
      acct.identifier.toLowerCase() === emailLower ||
      acct.user.email?.toLowerCase() === emailLower ||
      (usernameLower !== '' &&
        (acct.username?.toLowerCase() === usernameLower ||
          acct.user.username?.toLowerCase() === usernameLower))
  );
}

function attachLocalAuthMiddleware(middlewares: Connect.Server): void {
  middlewares.use('/__local-auth', async (req, res, next) => {
    if (req.method !== 'POST') {
      next();
      return;
    }

    const reqUrl = (req.url || '').split('?')[0];

    try {
      if (reqUrl === '/register') {
        const body = await readJsonBody(req);
        const fullName = sanitizeText(body.full_name);
        const username = sanitizeText(body.username).toLowerCase();
        const email = sanitizeText(body.email).toLowerCase();
        const section = VALID_SECTIONS.has(String(body.section))
          ? String(body.section)
          : 'Frontend';
        const role = String(body.role || '');
        const password = typeof body.password === 'string' ? body.password : '';

        if (!fullName || !username || !email || !VALID_ROLES.has(role) || password.length < 8) {
          sendJson(res, 400, { error: 'Please complete all required registration fields.' });
          return;
        }

        const accounts = readStoredAccounts();
        if (findConflict(accounts, email, username)) {
          sendJson(res, 409, { error: 'An account with that username or email already exists.' });
          return;
        }

        const user = buildUserFromPayload({ full_name: fullName, username, email, section, role });
        accounts.push({
          identifier: email,
          username,
          passwordHash: hashPassword(password),
          user,
          createdAt: new Date().toISOString(),
        });
        writeStoredAccounts(accounts);
        sendJson(res, 201, { user });
        return;
      }

      if (reqUrl === '/login') {
        const body = await readJsonBody(req);
        const idLower = sanitizeText(body.identifier).toLowerCase();
        const password = typeof body.password === 'string' ? body.password : '';
        if (!idLower || password.length < 8) {
          sendJson(res, 401, { error: 'Invalid username or password.' });
          return;
        }

        const accounts = readStoredAccounts();
        const match = accounts.find(
          (acct) =>
            (acct.identifier.toLowerCase() === idLower ||
              acct.user.email?.toLowerCase() === idLower ||
              acct.username?.toLowerCase() === idLower ||
              acct.user.username?.toLowerCase() === idLower) &&
            verifyPassword(password, acct.passwordHash)
        );

        if (!match) {
          sendJson(res, 401, { error: 'Invalid username or password.' });
          return;
        }

        sendJson(res, 200, { user: match.user });
        return;
      }

      if (reqUrl === '/sync') {
        const body = await readJsonBody(req);
        const incoming = Array.isArray(body.accounts) ? body.accounts.slice(0, 50) : [];
        const accounts = readStoredAccounts();
        let added = 0;

        for (const item of incoming) {
          if (!item || typeof item !== 'object') continue;
          const rec = item as Record<string, unknown>;
          const emailLower = sanitizeText(rec.identifier).toLowerCase();
          const usernameLower = sanitizeText(rec.username).toLowerCase();
          const password = typeof rec.password === 'string' ? rec.password : '';
          const userObj = rec.user as Record<string, unknown> | undefined;
          if (
            !emailLower ||
            password.length < 8 ||
            !userObj ||
            !VALID_ROLES.has(String(userObj.role)) ||
            !VALID_STATUSES.has(String(userObj.status))
          ) {
            continue;
          }
          if (findConflict(accounts, emailLower, usernameLower)) continue;

          accounts.push({
            identifier: emailLower,
            username: usernameLower || undefined,
            passwordHash: hashPassword(password),
            user: {
              user_id: sanitizeText(userObj.user_id) || `reg-${Date.now().toString(36)}`,
              usn: sanitizeText(userObj.usn) || 'IPDC-REG',
              full_name: sanitizeText(userObj.full_name) || usernameLower || emailLower,
              username: usernameLower || undefined,
              email: emailLower,
              role: String(userObj.role),
              status: String(userObj.status),
              team_name: sanitizeText(userObj.team_name) || 'IPDC',
              section: VALID_SECTIONS.has(String(userObj.section))
                ? String(userObj.section)
                : 'Frontend',
              member_id: sanitizeText(userObj.member_id) || sanitizeText(userObj.user_id),
              team_id: typeof userObj.team_id === 'string' ? userObj.team_id : null,
            },
            createdAt: new Date().toISOString(),
          });
          added += 1;
        }

        if (added > 0) {
          writeStoredAccounts(accounts);
        }
        sendJson(res, 200, { synced: added });
        return;
      }

      next();
    } catch (err) {
      sendJson(res, 400, {
        error: err instanceof Error ? err.message : 'Local auth request failed.',
      });
    }
  });
}

function ipdcLocalAuthPlugin(): Plugin {
  return {
    name: 'ipdc-local-auth-store',
    configureServer(server) {
      attachLocalAuthMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachLocalAuthMiddleware(server.middlewares);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const proxyTarget = env.VITE_API_PROXY_TARGET || 'http://localhost:3000';

  return {
    plugins: [react(), tailwindcss(), ipdcLocalAuthPlugin()],
    server: {
      watch: {
        // Never trigger HMR reloads when persisting local registered accounts.
        ignored: ['**/ipdc-accounts.json.local', '**/ipdc-accounts.json.local.tmp'],
      },
      // Forward /api to the backend so the frontend never needs CORS or a
      // hard-coded absolute URL during development.
      proxy: {
        '/api': {
          target: proxyTarget,
          changeOrigin: true,
        },
      },
    },
  };
});
