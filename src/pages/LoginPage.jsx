import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const {
    username, setUsername, password, setPassword,
    isRegistering, setIsRegistering,
    handleLogin, handleRegister,
    authError, successMessage,
  } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await (isRegistering ? handleRegister(e) : handleLogin(e));
    setLoading(false);
  };

  return (
    <div className="login-page">
      {/* Left — Form Panel */}
      <div className="login-left">
        <div className="login-form">
          <h1>{isRegistering ? 'Create Account' : 'Sign In'}</h1>
          <p className="subtitle">
            {isRegistering
              ? 'Register to start tracking your finances!'
              : 'Enter your credentials to access your dashboard!'}
          </p>

          {/* Error / Success */}
          {authError && (
            <div className="alert alert-error">{authError}</div>
          )}
          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}

          <form onSubmit={onSubmit}>
            {/* Username */}
            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label className="form-label">
                Username <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: '12px', top: '50%',
                  transform: 'translateY(-50%)', color: 'var(--text-muted)',
                  display: 'flex', alignItems: 'center'
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group" style={{ marginBottom: '4px' }}>
              <label className="form-label">
                Password <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: '12px', top: '50%',
                  transform: 'translateY(-50%)', color: 'var(--text-muted)',
                  display: 'flex', alignItems: 'center'
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  className="form-control"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  autoComplete={isRegistering ? 'new-password' : 'current-password'}
                  style={{ paddingLeft: '40px', paddingRight: '40px', width: '100%' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  style={{
                    position: 'absolute', right: '10px', top: '50%',
                    transform: 'translateY(-50%)', background: 'none',
                    border: 'none', cursor: 'pointer', color: 'var(--text-muted)',
                    display: 'flex', alignItems: 'center'
                  }}
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember / Forgot */}
            <div className="form-row-inline">
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <input type="checkbox" style={{ accentColor: 'var(--blue)' }} />
                Keep me logged in
              </label>
              <button type="button" className="link">Forgot password?</button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', height: '46px', fontSize: '15px', marginBottom: '16px', justifyContent: 'center' }}
              disabled={loading}
            >
              {loading ? (
                <div className="spinner" style={{ borderTopColor: 'white', borderColor: 'rgba(255,255,255,0.3)' }} />
              ) : (
                isRegistering ? 'Create Account' : 'Sign In'
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-secondary)' }}>
            {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
            <button
              className="link"
              onClick={() => {
                setIsRegistering(r => !r);
                setPassword('');
              }}
            >
              {isRegistering ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>

      {/* Right — Brand Panel */}
      <div className="login-right">
        <div style={{
          width: '56px', height: '56px',
          background: 'var(--blue)',
          borderRadius: '14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        </div>
        <p style={{
          color: 'white', fontSize: '22px', fontWeight: '700',
          fontFamily: 'var(--font-heading)', textAlign: 'center'
        }}>
          FinanceTracker
        </p>
        <p style={{
          color: '#94a3b8', fontSize: '13px', textAlign: 'center',
          maxWidth: '260px', lineHeight: '1.6'
        }}>
          Your personal AI-powered finance dashboard. Track, analyze and grow.
        </p>

        {/* Decorative SVG illustration */}
        <div style={{ marginTop: '32px', width: '100%', maxWidth: '280px' }}>
          <svg viewBox="0 0 320 180" fill="none" width="100%">
            {/* Background frame */}
            <rect x="10" y="10" width="300" height="160" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
            <line x1="10" y1="36" x2="310" y2="36" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
            <circle cx="24" cy="23" r="4" fill="rgba(255,255,255,0.15)" />
            <circle cx="36" cy="23" r="4" fill="rgba(255,255,255,0.1)" />
            <circle cx="48" cy="23" r="4" fill="rgba(255,255,255,0.07)" />
            {/* Bars */}
            <rect x="30" y="60" width="36" height="90" rx="4" fill="#465fff" fillOpacity="0.85" />
            <rect x="82" y="85" width="36" height="65" rx="4" fill="#80b4ff" fillOpacity="0.75" />
            <rect x="134" y="50" width="36" height="100" rx="4" fill="#17b26a" fillOpacity="0.8" />
            <rect x="186" y="100" width="36" height="50" rx="4" fill="#f59e0b" fillOpacity="0.75" />
            <rect x="238" y="70" width="36" height="80" rx="4" fill="#a78bfa" fillOpacity="0.75" />
            {/* Baseline */}
            <line x1="20" y1="150" x2="300" y2="150" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
    </div>
  );
}