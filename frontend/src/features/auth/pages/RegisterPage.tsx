import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff, Lock } from 'lucide-react';
import IpdcBrand from '../../../components/brand/IpdcBrand';
import './RegisterPage.css';

type TeamSection = 'Frontend' | 'Backend' | 'Database';
type RegistrationRole = 'MEMBER' | 'TEAM_LEADER' | 'PROJECT_MANAGER';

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
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[a-zA-Z0-9._-]{3,}$/.test(username.trim())) {
      setError('Username must be at least 3 characters (letters, numbers, ., _, or -).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address (e.g., name@gmail.com).');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setCreated(true);
  };

  return (
    <div className="ipdc-register-page">
      <header className="ipdc-register-header">
        <IpdcBrand variant="compact" />

        <div className="ipdc-register-header-actions">
          <span className="ipdc-portal-badge">
            <Lock className="h-3 w-3" />
            Secure Portal
          </span>
        </div>
      </header>

      <main className="ipdc-register-main">
        <div className="ipdc-register-grid">
          <div className="ipdc-register-brand-col">
            <IpdcBrand variant="hero" />

            <div className="space-y-3">
              <p className="ipdc-eyebrow">IPDC Operations System</p>
              <h1 className="ipdc-hero-title">
                Create your{' '}
                <span className="ipdc-hero-underline">IPDC account.</span>
              </h1>
              <p className="ipdc-hero-subtitle">
                Register your member profile to join Frontend, Backend, or Database squads,
                submit daily work updates, and track attendance across club sprints.
              </p>
            </div>
          </div>

          <div className="ipdc-register-card">
            <p className="ipdc-card-eyebrow">New Member Registration</p>
            <h2 className="ipdc-card-heading">Create Your Account</h2>

            {created ? (
              <div className="ipdc-alert-success">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Account Request Submitted</span>
                </div>
                <p className="text-xs leading-relaxed text-neutral-600">
                  Welcome, <strong>{fullName}</strong> (@{username.trim()}). Your{' '}
                  <strong>{section}</strong> registration is ready for coordinator approval.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="ipdc-submit-btn"
                >
                  Proceed to Login
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="ipdc-register-form" noValidate>
                {error && (
                  <div className="ipdc-alert-error">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="ipdc-form-row">
                  <div className="ipdc-field">
                    <label htmlFor="reg-name" className="ipdc-label">
                      Full Name
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Ananya S"
                      className="ipdc-input"
                    />
                  </div>

                  <div className="ipdc-field">
                    <label htmlFor="reg-username" className="ipdc-label">
                      Username
                    </label>
                    <input
                      id="reg-username"
                      type="text"
                      autoComplete="username"
                      spellCheck={false}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g., ananya_s"
                      className="ipdc-input"
                    />
                  </div>
                </div>

                <div className="ipdc-field">
                  <label htmlFor="reg-email" className="ipdc-label">
                    Email Address (Gmail / Institutional)
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@gmail.com"
                    className="ipdc-input"
                  />
                </div>

                <div className="ipdc-form-row">
                  <div className="ipdc-field">
                    <label htmlFor="reg-section" className="ipdc-label">
                      Team Section
                    </label>
                    <select
                      id="reg-section"
                      value={section}
                      onChange={(e) => setSection(e.target.value as TeamSection)}
                      className="ipdc-select"
                    >
                      <option value="Frontend">Frontend</option>
                      <option value="Backend">Backend</option>
                      <option value="Database">Database</option>
                    </select>
                  </div>

                  <div className="ipdc-field">
                    <label htmlFor="reg-role" className="ipdc-label">
                      Portal Role
                    </label>
                    <select
                      id="reg-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value as RegistrationRole)}
                      className="ipdc-select"
                    >
                      <option value="MEMBER">Member</option>
                      <option value="TEAM_LEADER">Team Leader</option>
                      <option value="PROJECT_MANAGER">Project Manager</option>
                    </select>
                  </div>
                </div>

                <div className="ipdc-form-row">
                  <div className="ipdc-field">
                    <label htmlFor="reg-password" className="ipdc-label">
                      Password
                    </label>
                    <div className="ipdc-input-wrap">
                      <input
                        id="reg-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min. 8 characters"
                        className="ipdc-input ipdc-input-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="ipdc-password-toggle"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="ipdc-field">
                    <label htmlFor="reg-confirm" className="ipdc-label">
                      Confirm Password
                    </label>
                    <input
                      id="reg-confirm"
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="ipdc-input"
                    />
                  </div>
                </div>

                <button type="submit" className="ipdc-submit-btn">
                  Create Account
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <div className="ipdc-card-footer">
              Already have an account?{' '}
              <Link to="/login" className="ipdc-link">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
