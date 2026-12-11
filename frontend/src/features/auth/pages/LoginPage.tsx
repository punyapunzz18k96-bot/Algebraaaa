import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  Users,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { authService, type LoginPortalType } from '../../../services/authService';
import IpdcBrand from '../../../components/brand/IpdcBrand';
import ipdcLogo from '../../../assets/ipdc-logo.jpg';

type ActivePortal = 'MEMBER' | 'ADMIN';

interface LoginPageProps {
  initialPortal?: LoginPortalType | null;
}

const PORTAL_CONFIG: Record<
  ActivePortal,
  {
    cardTitle: string;
    title: string;
    subtitle: string;
    cardDescription: string;
    placeholder: string;
    buttonBg: string;
    badgeBg: string;
    icon: typeof Users;
  }
> = {
  MEMBER: {
    cardTitle: 'Members',
    title: 'Members | Login',
    subtitle: 'For Team Leads, Project Managers & all club team members',
    cardDescription:
      'For Team Leads, Project Managers, and team members to track daily work updates, milestones, tasks, and attendance',
    placeholder: 'Enter Student USN (e.g., 4AI23CS002) or @aiet.org.in email',
    buttonBg: 'bg-[#0a0a0a] hover:bg-neutral-800',
    badgeBg: 'bg-white text-[#0a0a0a] border border-neutral-900',
    icon: Users,
  },
  ADMIN: {
    cardTitle: 'Admin',
    title: 'Admin | Login',
    subtitle: 'For CEO, Coordinators, Admins & Club Leadership',
    cardDescription:
      'For CEO, Coordinators, and Admins to manage projects, approve requests, and oversee club-wide analytics',
    placeholder: 'Enter your CEO, coordinator, or admin @aiet.org.in email',
    buttonBg: 'bg-[#0a0a0a] hover:bg-neutral-800',
    badgeBg: 'bg-[#0a0a0a] text-white border border-[#0a0a0a]',
    icon: ShieldCheck,
  },
};

function normalizePortal(portal?: LoginPortalType | null): ActivePortal | null {
  if (!portal) return null;
  return portal === 'ADMIN' ? 'ADMIN' : 'MEMBER';
}

function PortalIllustration({ portal }: { portal: ActivePortal }) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center rounded-2xl border border-neutral-200 bg-[#fafafa] p-8 text-center">
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <img
          src={ipdcLogo}
          alt="IPDC — Depth Creates Advantage"
          className="h-56 w-56 object-contain mix-blend-multiply"
        />
      </div>
      <div className="mt-6 space-y-1.5">
        <span className="inline-block rounded-full bg-[#0a0a0a] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          {portal === 'ADMIN' ? 'Leadership & Admin Access' : 'Member & Team Access'}
        </span>
        <p className="text-xs font-medium text-neutral-500">
          Precision tracking, deep execution, unified visibility.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage({ initialPortal = null }: LoginPageProps) {
  const navigate = useNavigate();
  const { login, loading, error, sessionExpired, clearError } = useAuth();

  const [selectedPortal, setSelectedPortal] = useState<ActivePortal | null>(() =>
    normalizePortal(initialPortal)
  );
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(() =>
    authService.getRemainingLockoutSeconds()
  );

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = setInterval(() => {
      const remaining = authService.getRemainingLockoutSeconds();
      setLockoutSeconds(remaining);
    }, 1000);
    return () => clearInterval(timer);
  }, [lockoutSeconds]);

  const handleSelectPortal = (portal: ActivePortal) => {
    setSelectedPortal(portal);
    setIdentifier('');
    setPassword('');
    setShowPassword(false);
    setValidationError(null);
    clearError();
  };

  const handleBack = () => {
    setSelectedPortal(null);
    setPassword('');
    setShowPassword(false);
    setValidationError(null);
    clearError();
  };

  const validateForm = (): boolean => {
    const trimmed = identifier.trim();
    if (!trimmed) {
      setValidationError(
        selectedPortal === 'MEMBER'
          ? 'Please enter your Student USN or @aiet.org.in email.'
          : 'Please enter your institutional @aiet.org.in email.'
      );
      return false;
    }

    if (trimmed.includes('@') && !/^[^\s@]+@aiet\.org\.in$/i.test(trimmed)) {
      setValidationError('Only official @aiet.org.in institutional email addresses are permitted.');
      return false;
    }

    if (selectedPortal === 'ADMIN' && !trimmed.includes('@')) {
      setValidationError('Admin portal requires an official @aiet.org.in institutional email.');
      return false;
    }

    if (!password) {
      setValidationError('Please enter your password.');
      return false;
    }

    if (password.length < 8) {
      setValidationError('Password must be at least 8 characters.');
      return false;
    }

    setValidationError(null);
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedPortal) return;
    clearError();

    const currentLockout = authService.getRemainingLockoutSeconds();
    if (currentLockout > 0) {
      setLockoutSeconds(currentLockout);
      return;
    }

    if (!validateForm()) return;

    try {
      const loggedInUser = await login({
        identifier: identifier.trim(),
        password,
        portalType: selectedPortal,
      });
      setPassword('');
      if (loggedInUser.status !== 'ACTIVE') {
        navigate('/account-status', {
          state: { status: loggedInUser.status, email: loggedInUser.email },
        });
        return;
      }
      navigate('/');
    } catch {
      setLockoutSeconds(authService.getRemainingLockoutSeconds());
    }
  };

  if (!selectedPortal) {
    return (
      <div className="flex min-h-screen flex-col bg-[#fafafa] text-[#0a0a0a]">
        <header className="flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-6 lg:px-12">
          <IpdcBrand variant="compact" />

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0a0a0a] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
            <Lock className="h-3 w-3" />
            Secure Portal
          </span>
        </header>

        <main className="flex flex-1 items-center justify-center p-6">
          <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <IpdcBrand variant="hero" />

              <div className="space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">
                  IPDC Operations System
                </p>
                <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#0a0a0a] sm:text-4xl">
                  The sharpest way to track your{' '}
                  <span className="underline decoration-[#0a0a0a] decoration-2 underline-offset-4">
                    club work.
                  </span>
                </h1>
                <p className="text-sm leading-relaxed text-neutral-600">
                  Centralized monochrome workspace for monitoring daily work progress, project
                  milestones, task completions, and club attendance across Frontend, Backend, and
                  Database teams.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <p className="px-1 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                  Select Access Portal
                </p>

                {(['MEMBER', 'ADMIN'] as ActivePortal[]).map((key) => {
                  const item = PORTAL_CONFIG[key];
                  const Icon = item.icon;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectPortal(key)}
                      className="group flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4 text-left transition hover:border-[#0a0a0a] hover:bg-neutral-50"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.badgeBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h2 className="font-display text-sm font-bold text-[#0a0a0a]">
                            {item.cardTitle}
                          </h2>
                          <p className="mt-0.5 text-xs leading-relaxed text-neutral-500">
                            {item.cardDescription}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const config = PORTAL_CONFIG[selectedPortal];
  const activeError =
    lockoutSeconds > 0
      ? `Too many failed login attempts. Please wait ${lockoutSeconds}s before trying again.`
      : validationError || error;

  return (
    <div className="flex min-h-screen flex-col bg-white p-6 text-[#0a0a0a] lg:p-10">
      <div>
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-bold tracking-wider text-[#0a0a0a] transition hover:border-[#0a0a0a] hover:bg-neutral-50"
        >
          <ChevronLeft className="h-4 w-4" />
          BACK
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center py-6">
        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="hidden lg:block">
            <PortalIllustration portal={selectedPortal} />
          </div>

          <div className="mx-auto w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
            <div className="mb-6 text-center">
              <div className="mb-4 flex justify-center">
                <IpdcBrand variant="compact" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0a0a0a]">{config.title}</h2>
              <p className="mt-1 text-xs text-neutral-500">{config.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {sessionExpired && (
                <div className="flex items-start gap-2 rounded-lg border border-neutral-900 bg-neutral-50 p-3 text-xs text-[#0a0a0a]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0a0a0a]" />
                  <span>Your session expired due to inactivity. Please sign in again.</span>
                </div>
              )}

              {activeError && (
                <div className="flex items-start gap-2 rounded-lg border-2 border-[#0a0a0a] bg-white p-3 text-xs font-medium text-[#0a0a0a]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0a0a0a]" />
                  <span>{activeError}</span>
                </div>
              )}

              <div>
                <input
                  type="text"
                  autoComplete="username"
                  spellCheck={false}
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder={config.placeholder}
                  className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm text-[#0a0a0a] placeholder-neutral-400 transition focus:border-[#0a0a0a] focus:outline-none focus:ring-2 focus:ring-[#0a0a0a]/15"
                />
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Enter your password (min. 8 characters)"
                  className="w-full rounded-lg border border-neutral-300 px-4 py-2.5 pr-10 text-sm text-[#0a0a0a] placeholder-neutral-400 transition focus:border-[#0a0a0a] focus:outline-none focus:ring-2 focus:ring-[#0a0a0a]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#0a0a0a]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={loading || lockoutSeconds > 0}
                  className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition disabled:opacity-60 sm:w-auto sm:min-w-[160px] ${config.buttonBg}`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : lockoutSeconds > 0 ? (
                    `Locked (${lockoutSeconds}s)`
                  ) : (
                    'Login'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}