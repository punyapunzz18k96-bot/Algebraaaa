import { useState, useEffect, type CSSProperties, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  TrendingUp,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../../../services/authService';
import IpdcCardEmblem from '../components/IpdcCardEmblem';
import OrcaBreachStage from '../components/OrcaBreachStage';
import ipdcLogo from '../../../assets/ipdc-logo.jpg';
import './LoginPage.css';

/** Renders text split into indexed character spans for staggered wave hover effects. */
function WaveText({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((char, index) => (
        <span
          key={`${index}-${char}`}
          className="ipdc-wave-char"
          style={{ '--char-i': index } as CSSProperties}
          aria-hidden="true"
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading, error, sessionExpired, clearError } = useAuth();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [forgotNotice, setForgotNotice] = useState(false);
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

  const validateForm = (): boolean => {
    const trimmed = identifier.trim();
    if (!trimmed) {
      setValidationError('Please enter your username or email address.');
      return false;
    }

    if (trimmed.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setValidationError('Please enter a valid email address (e.g., name@gmail.com).');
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
    clearError();
    setForgotNotice(false);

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

  const activeError =
    lockoutSeconds > 0
      ? `Too many failed login attempts. Please wait ${lockoutSeconds}s before trying again.`
      : validationError || error;

  return (
    <div className="ipdc-signin-page">
      {/* Top-right monochrome wave */}
      <svg
        className="ipdc-bg-top-wave"
        viewBox="0 0 460 300"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M180 0H460V240C375 215 320 155 280 95C245 45 215 15 180 0Z"
          fill="#0a0a0a"
        />
        <path
          d="M110 0H210C250 30 285 75 325 130C365 185 410 220 460 235V265C390 250 340 205 295 145C245 80 185 25 110 0Z"
          fill="#e5e7eb"
          fillOpacity="0.65"
        />
      </svg>

      {/* Soft studio halo behind hero */}
      <div className="ipdc-bg-halo" aria-hidden="true" />

      {/* Left leaping orca suspended in air with falling water */}
      <OrcaBreachStage />

      {/* Bottom sweeping waves */}
      <svg
        className="ipdc-bg-bottom-wave"
        viewBox="0 0 1440 180"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 120C220 165 440 130 680 85C920 40 1180 35 1440 95V180H0V120Z"
          fill="#1f1f1f"
        />
        <path
          d="M0 145C260 175 510 140 760 95C1020 50 1240 60 1440 115V180H0V145Z"
          fill="#0a0a0a"
        />
      </svg>

      {/* Top Header */}
      <header className="ipdc-signin-header">
        <div className="ipdc-header-brand">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 overflow-hidden rounded-lg border border-neutral-900 bg-white">
              <img
                src={ipdcLogo}
                alt="IPDC"
                className="h-full w-full scale-125 object-cover object-center mix-blend-multiply"
              />
            </div>
            <span className="font-display text-lg font-bold tracking-[0.12em] text-[#0a0a0a]">
              IPDC
            </span>
          </div>

          <span className="ipdc-header-brand-divider" />
          <span className="ipdc-header-tagline">Depth Creates Advantage</span>
        </div>

        <span className="ipdc-secure-pill">
          <Lock className="h-3.5 w-3.5" />
          Secure Portal
        </span>
      </header>

      {/* Main Content */}
      <main className="ipdc-signin-main">
        <div className="ipdc-signin-container">
          {/* Left Hero Column */}
          <section className="ipdc-hero-col">
            <h1 className="ipdc-hero-heading">
              <span className="ipdc-hero-heading-light">Dive Deeper into</span>
              <span className="ipdc-hero-heading-bold">Your Club Journey</span>
            </h1>

            <p className="ipdc-hero-copy">
              Join the IPDC community and be a part of something <strong>greater.</strong>
            </p>

            <div className="ipdc-feature-list">
              <div className="ipdc-feature-item">
                <span className="ipdc-feature-icon">
                  <Users className="h-4 w-4" />
                </span>
                <span>Collaborate with your club</span>
              </div>

              <div className="ipdc-feature-item">
                <span className="ipdc-feature-icon">
                  <TrendingUp className="h-4 w-4" />
                </span>
                <span>Track your progress</span>
              </div>

              <div className="ipdc-feature-item">
                <span className="ipdc-feature-icon">
                  <Trophy className="h-4 w-4" />
                </span>
                <span>Achieve more together</span>
              </div>
            </div>
          </section>

          {/* Right Sign-In Card */}
          <section className="ipdc-card-col">
            <div className="ipdc-signin-card">
              <IpdcCardEmblem />

              <h2 className="ipdc-card-title">Sign In</h2>
              <p className="ipdc-card-subtitle">Enter your details to access your account</p>

              <form onSubmit={handleSubmit} className="ipdc-signin-form" noValidate>
                {sessionExpired && (
                  <div className="ipdc-alert-banner">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>Your session expired due to inactivity. Please sign in again.</span>
                  </div>
                )}

                {activeError && (
                  <div className="ipdc-alert-banner">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{activeError}</span>
                  </div>
                )}

                {forgotNotice && (
                  <div className="ipdc-alert-banner">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>Please contact your IPDC Coordinator to reset your password.</span>
                  </div>
                )}

                <div className="ipdc-form-group">
                  <label htmlFor="login-identifier" className="ipdc-form-label">
                    Username or Email
                  </label>
                  <div className="ipdc-input-box">
                    <Mail className="ipdc-input-icon-left h-4 w-4" />
                    <input
                      id="login-identifier"
                      type="text"
                      autoComplete="username"
                      spellCheck={false}
                      value={identifier}
                      onChange={(e) => {
                        setIdentifier(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder="e.g. ananya_s or name@gmail.com"
                      className="ipdc-form-input"
                    />
                  </div>
                </div>

                <div className="ipdc-form-group">
                  <label htmlFor="login-password" className="ipdc-form-label">
                    Password
                  </label>
                  <div className="ipdc-input-box">
                    <Lock className="ipdc-input-icon-left h-4 w-4" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder="Enter your password"
                      className="ipdc-form-input ipdc-form-input-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="ipdc-eye-btn"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="ipdc-form-options">
                  <label className="ipdc-remember-label">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="ipdc-checkbox"
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setForgotNotice((prev) => !prev)}
                    className="ipdc-forgot-link ipdc-wave-link"
                    aria-label="Forgot Password?"
                  >
                    <WaveText text="Forgot Password?" />
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading || lockoutSeconds > 0}
                  className="ipdc-btn-primary"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : lockoutSeconds > 0 ? (
                    `Locked (${lockoutSeconds}s)`
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="ipdc-or-divider">or</div>

              <Link to="/register" className="ipdc-btn-outline">
                <UserPlus className="h-4 w-4" />
                Create Your Account
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="ipdc-card-bottom">
                Don&apos;t have an account?{' '}
                <Link
                  to="/register"
                  className="ipdc-signup-link ipdc-wave-link"
                  aria-label="Sign Up"
                >
                  <WaveText text="Sign Up" />
                </Link>
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
