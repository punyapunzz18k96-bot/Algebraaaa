import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  GraduationCap,
  Users,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { authService, type LoginPortalType } from '../../../services/authService';

interface LoginPageProps {
  initialPortal?: LoginPortalType | null;
}

const PORTAL_CONFIG: Record<
  LoginPortalType,
  {
    title: string;
    subtitle: string;
    cardDescription: string;
    placeholder: string;
    buttonBg: string;
    badgeBg: string;
    icon: typeof GraduationCap;
  }
> = {
  MEMBER: {
    title: 'Member | Login',
    subtitle: 'Log daily progress, view assigned tasks & update your skills',
    cardDescription: 'Track daily work updates, view tasks, attendance, and manage your member profile',
    placeholder: 'Enter Student USN (e.g., 4AI23CS002) or @aiet.org.in email',
    buttonBg: 'bg-blue-600 hover:bg-blue-700',
    badgeBg: 'bg-blue-50 text-blue-600',
    icon: GraduationCap,
  },
  LEAD: {
    title: 'Team Lead & PM | Login',
    subtitle: 'Assign tasks, review submissions & monitor team progress',
    cardDescription: 'Manage project milestones, assign tasks to members, and review work submissions',
    placeholder: 'Enter your @aiet.org.in institutional email',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
    badgeBg: 'bg-indigo-50 text-indigo-600',
    icon: Users,
  },
  ADMIN: {
    title: 'Coordinator & Admin | Login',
    subtitle: 'Club Activity Tracker Administrative Authentication',
    cardDescription: 'Manage projects, approve leave/profile requests, and view club-wide analytics',
    placeholder: 'Enter your admin or coordinator @aiet.org.in email',
    buttonBg: 'bg-slate-900 hover:bg-slate-800',
    badgeBg: 'bg-slate-100 text-slate-800',
    icon: ShieldCheck,
  },
};

function PortalIllustration({ portal }: { portal: LoginPortalType }) {
  if (portal === 'MEMBER') {
    return (
      <svg viewBox="0 0 400 300" className="w-full max-w-md mx-auto" fill="none">
        <ellipse cx="200" cy="160" rx="165" ry="110" fill="#EFF6FF" />
        <rect x="75" y="195" width="250" height="16" rx="8" fill="#BFDBFE" />
        <rect x="105" y="179" width="190" height="16" rx="8" fill="#93C5FD" />
        <circle cx="155" cy="95" r="22" fill="#1E3A8A" />
        <path d="M120 179C120 145 190 145 190 179H120Z" fill="#2563EB" />
        <rect x="150" y="138" width="68" height="41" rx="6" fill="#1E293B" />
        <rect x="156" y="144" width="56" height="28" rx="3" fill="#38BDF8" />
        <rect x="235" y="75" width="90" height="52" rx="10" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
        <rect x="247" y="88" width="46" height="6" rx="3" fill="#2563EB" />
        <rect x="247" y="100" width="64" height="6" rx="3" fill="#93C5FD" />
        <rect x="247" y="111" width="35" height="6" rx="3" fill="#34D399" />
      </svg>
    );
  }

  if (portal === 'LEAD') {
    return (
      <svg viewBox="0 0 400 300" className="w-full max-w-md mx-auto" fill="none">
        <ellipse cx="200" cy="155" rx="165" ry="115" fill="#EEF2FF" />
        <path d="M90 215H310" stroke="#C7D2FE" strokeWidth="6" strokeLinecap="round" />
        <rect x="115" y="115" width="170" height="100" rx="8" fill="#FDE68A" />
        <polygon points="105,118 200,65 295,118" fill="#F97316" />
        <rect x="178" y="155" width="44" height="60" rx="4" fill="#FFFFFF" />
        <rect x="132" y="135" width="26" height="28" rx="4" fill="#FFFFFF" />
        <rect x="242" y="135" width="26" height="28" rx="4" fill="#FFFFFF" />
        <circle cx="145" cy="185" r="10" fill="#4F46E5" />
        <rect x="135" y="196" width="20" height="19" rx="5" fill="#6366F1" />
        <circle cx="255" cy="185" r="10" fill="#0EA5E9" />
        <rect x="245" y="196" width="20" height="19" rx="5" fill="#38BDF8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full max-w-md mx-auto" fill="none">
      <ellipse cx="200" cy="155" rx="165" ry="115" fill="#F1F5F9" />
      <rect x="95" y="75" width="185" height="125" rx="12" fill="#F97316" />
      <rect x="105" y="85" width="165" height="100" rx="6" fill="#FFFFFF" />
      <rect x="165" y="200" width="45" height="18" fill="#EA580C" />
      <rect x="145" y="216" width="85" height="8" rx="4" fill="#9A3412" />
      <rect x="122" y="102" width="55" height="10" rx="4" fill="#1E293B" />
      <rect x="122" y="122" width="130" height="8" rx="4" fill="#E2E8F0" />
      <rect x="122" y="138" width="105" height="8" rx="4" fill="#CBD5E1" />
      <rect x="122" y="156" width="30" height="18" rx="3" fill="#3B82F6" />
      <rect x="160" y="148" width="30" height="26" rx="3" fill="#6366F1" />
      <rect x="198" y="140" width="30" height="34" rx="3" fill="#10B981" />
      <rect x="255" y="192" width="75" height="14" rx="4" fill="#1E3A8A" />
      <rect x="262" y="178" width="68" height="14" rx="4" fill="#DC2626" />
    </svg>
  );
}

export default function LoginPage({ initialPortal = null }: LoginPageProps) {
  const navigate = useNavigate();
  const { login, loading, error, sessionExpired, clearError } = useAuth();

  const [selectedPortal, setSelectedPortal] = useState<LoginPortalType | null>(initialPortal);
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

  const handleSelectPortal = (portal: LoginPortalType) => {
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

    if (selectedPortal !== 'MEMBER' && !trimmed.includes('@')) {
      setValidationError('This portal requires an official @aiet.org.in institutional email.');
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
        navigate('/account-status', { state: { status: loggedInUser.status, email: loggedInUser.email } });
        return;
      }
      navigate('/');
    } catch {
      setLockoutSeconds(authService.getRemainingLockoutSeconds());
    }
  };

  if (!selectedPortal) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-6 lg:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
              TA
            </div>
            <div>
              <span className="font-bold text-slate-900 text-base tracking-tight">TEAM ALGEBRA</span>
              <span className="hidden sm:inline text-xs text-slate-400 ml-2">Club Activity Tracker</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
            <Lock className="w-3.5 h-3.5" />
            AIET Secure Portal
          </span>
        </header>

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Club Tracking System • Team Algebra
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                The smartest way to track your{' '}
                <span className="text-blue-600 underline decoration-blue-300">club work.</span>
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Centralized workspace for monitoring daily work progress, project milestones, task completions, and club attendance across Frontend, Backend, and Database teams.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">
                  Log In As
                </p>

                {(Object.keys(PORTAL_CONFIG) as LoginPortalType[]).map((key) => {
                  const item = PORTAL_CONFIG[key];
                  const Icon = item.icon;
                  const label =
                    key === 'MEMBER'
                      ? 'Club Member / Student'
                      : key === 'LEAD'
                      ? 'Team Leader / Project Manager'
                      : 'Coordinator / Admin';

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectPortal(key)}
                      className="w-full text-left p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition flex items-start justify-between gap-3 group cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl ${item.badgeBg} flex items-center justify-center shrink-0 mt-0.5`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition">
                            {label}
                          </h2>
                          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                            {item.cardDescription}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 mt-1" />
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
    <div className="min-h-screen bg-white flex flex-col p-6 lg:p-10">
      <div>
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm hover:bg-slate-50 text-xs font-bold text-slate-700 tracking-wide transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          BACK
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="hidden lg:block">
            <PortalIllustration portal={selectedPortal} />
          </div>

          <div className="w-full max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                  TA
                </div>
                <span className="font-extrabold text-slate-900 tracking-tight text-base">
                  TEAM ALGEBRA
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{config.title}</h2>
              <p className="text-xs text-slate-500 mt-1">{config.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {sessionExpired && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>Your session expired due to inactivity. Please sign in again.</span>
                </div>
              )}

              {activeError && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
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
                  className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                  className="w-full px-4 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={loading || lockoutSeconds > 0}
                  className={`w-full sm:w-auto sm:min-w-[140px] flex items-center justify-center gap-2 px-6 py-2.5 ${config.buttonBg} disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition cursor-pointer`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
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