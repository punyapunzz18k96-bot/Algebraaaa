import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  AtSign,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  TrendingUp,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import { authService } from '../../../services/authService';
import OrcaBreachStage from '../components/OrcaBreachStage';
import ipdcLogo from '../../../assets/ipdc-logo.jpg';
import './LoginPage.css';
import './RegisterPage.css';

type TeamSection = 'Frontend' | 'Backend' | 'Database';
type RegistrationRole = 'MEMBER' | 'TEAM_LEADER' | 'PROJECT_MANAGER' | 'CEO' | 'DIRECTOR';

const PORTAL_ROLE_LABELS: Record<RegistrationRole, string> = {
  MEMBER: 'Member',
  TEAM_LEADER: 'Team Leader',
  PROJECT_MANAGER: 'Project Manager',
  CEO: 'CEO',
  DIRECTOR: 'Director',
};

export default function RegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [section, setSection] = useState<TeamSection>('Frontend');
  const [role, setRole] = useState<RegistrationRole>('MEMBER');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || fullName.trim().length > 100) {
      setError('Please enter a full name (maximum 100 characters).');
      return;
    }

    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username.trim())) {
      setError('Username must be 3–32 characters (letters, numbers, ., _, or -).');
      return;
    }

    if (email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address (e.g., name@gmail.com).');
      return;
    }

    if (password.length < 8 || password.length > 128) {
      setError('Password must be between 8 and 128 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await authService.register({
        full_name: fullName,
        username,
        email,
        section,
        role,
        password,
      });
      setCreated(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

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

      {/* Left leaping orca + animated ocean water + sun */}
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

          {/* Right Create Account Card */}
          <section className="ipdc-card-col">
            <div className="ipdc-signin-card ipdc-register-card-mod">
              <div className="ipdc-card-emblem">
                <img
                  src={ipdcLogo}
                  alt="IPDC Logo"
                  className="ipdc-card-emblem-img"
                />
              </div>

              <h2 className="ipdc-card-title">Create Account</h2>
              <p className="ipdc-card-subtitle">Enter your details to join the IPDC club</p>

              {created ? (
                <div className="ipdc-success-box">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Account Created</span>
                  </div>
                  <p className="text-xs leading-relaxed text-neutral-600">
                    Welcome, <strong>{fullName}</strong> (@{username.trim()}). Your{' '}
                    <strong>{section}</strong> account with portal role{' '}
                    <strong>{PORTAL_ROLE_LABELS[role]}</strong> is ready to sign in.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="ipdc-btn-primary"
                  >
                    Proceed to Sign In
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="ipdc-signin-form" noValidate>
                  {error && (
                    <div className="ipdc-alert-banner">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="ipdc-reg-row">
                    <div className="ipdc-form-group">
                      <label htmlFor="reg-name" className="ipdc-form-label">
                        Full Name
                      </label>
                      <div className="ipdc-input-box">
                        <User className="ipdc-input-icon-left h-4 w-4" />
                        <input
                          id="reg-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Ananya S"
                          maxLength={100}
                          className="ipdc-form-input ipdc-form-input-compact"
                        />
                      </div>
                    </div>

                    <div className="ipdc-form-group">
                      <label htmlFor="reg-username" className="ipdc-form-label">
                        Username
                      </label>
                      <div className="ipdc-input-box">
                        <AtSign className="ipdc-input-icon-left h-4 w-4" />
                        <input
                          id="reg-username"
                          type="text"
                          autoComplete="username"
                          spellCheck={false}
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="ananya_s"
                          maxLength={32}
                          className="ipdc-form-input ipdc-form-input-compact"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="ipdc-form-group">
                    <label htmlFor="reg-email" className="ipdc-form-label">
                      Email Address
                    </label>
                    <div className="ipdc-input-box">
                      <Mail className="ipdc-input-icon-left h-4 w-4" />
                      <input
                        id="reg-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@gmail.com"
                        maxLength={254}
                        className="ipdc-form-input"
                      />
                    </div>
                  </div>

                  <div className="ipdc-reg-row">
                    <div className="ipdc-form-group">
                      <label htmlFor="reg-section" className="ipdc-form-label">
                        Team Section
                      </label>
                      <select
                        id="reg-section"
                        value={section}
                        onChange={(e) => setSection(e.target.value as TeamSection)}
                        className="ipdc-form-select"
                      >
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                        <option value="Database">Database</option>
                      </select>
                    </div>

                    <div className="ipdc-form-group">
                      <label htmlFor="reg-role" className="ipdc-form-label">
                        Portal Role
                      </label>
                      <select
                        id="reg-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value as RegistrationRole)}
                        className="ipdc-form-select"
                      >
                        <option value="MEMBER">Member</option>
                        <option value="TEAM_LEADER">Team Leader</option>
                        <option value="PROJECT_MANAGER">Project Manager</option>
                        <option value="CEO">CEO</option>
                        <option value="DIRECTOR">Director</option>
                      </select>
                    </div>
                  </div>

                  <div className="ipdc-reg-row">
                    <div className="ipdc-form-group">
                      <label htmlFor="reg-password" className="ipdc-form-label">
                        Password
                      </label>
                      <div className="ipdc-input-box">
                        <Lock className="ipdc-input-icon-left h-4 w-4" />
                        <input
                          id="reg-password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Min. 8 chars"
                          maxLength={128}
                          className="ipdc-form-input ipdc-form-input-compact ipdc-form-input-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="ipdc-eye-btn"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="ipdc-form-group">
                      <label htmlFor="reg-confirm" className="ipdc-form-label">
                        Confirm Password
                      </label>
                      <div className="ipdc-input-box">
                        <Lock className="ipdc-input-icon-left h-4 w-4" />
                        <input
                          id="reg-confirm"
                          type={showPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter"
                          maxLength={128}
                          className="ipdc-form-input ipdc-form-input-compact"
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" disabled={submitting} className="ipdc-btn-primary">
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        Create Your Account
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              <div className="ipdc-or-divider">or</div>

              <Link to="/login" className="ipdc-btn-outline">
                Sign In to Existing Account
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
