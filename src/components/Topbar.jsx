import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';

export default function TopBar({ onMenuClick }) {
  const { username, logout } = useAuth();
  const { seedMockData, exportToCSV, exportToJSON, transactions, isOfflineDemo, searchQuery, setSearchQuery } = useTransactions();

  const [exportOpen, setExportOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const exportRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (exportRef.current && !exportRef.current.contains(event.target)) {
        setExportOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = username ? username.slice(0, 2).toUpperCase() : 'U';

  return (
    <header className="topbar">
      {/* Left: hamburger (mobile) + search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
        {/* Mobile burger */}
        <button
          onClick={onMenuClick}
          className="icon-btn"
          style={{ display: 'none' }}
          id="mobile-menu-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Search bar */}
        <div style={{ position: 'relative', maxWidth: '340px', width: '100%' }}>
          <span style={{
            position: 'absolute', left: '12px', top: '50%',
            transform: 'translateY(-50%)', color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center'
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            style={{
              width: '100%', height: '38px',
              padding: '0 40px 0 36px',
              border: '1px solid var(--border)',
              borderRadius: '8px', fontSize: '13px',
              fontFamily: 'var(--font)',
              color: 'var(--text-primary)',
              background: '#f8fafc',
              outline: 'none',
              transition: 'border-color 0.15s, box-shadow 0.15s',
            }}
            onFocus={e => {
              e.target.style.borderColor = 'var(--blue)';
              e.target.style.boxShadow = '0 0 0 3px rgba(70,95,255,0.1)';
              e.target.style.background = '#fff';
            }}
            onBlur={e => {
              e.target.style.borderColor = 'var(--border)';
              e.target.style.boxShadow = 'none';
              e.target.style.background = '#f8fafc';
            }}
          />
          <span style={{
            position: 'absolute', right: '10px', top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '10px', fontWeight: 600,
            color: 'var(--text-muted)',
            background: 'var(--page-bg)',
            border: '1px solid var(--border)',
            padding: '2px 5px', borderRadius: '4px',
            userSelect: 'none'
          }}>
            ⌘ K
          </span>
        </div>
      </div>

      {/* Right: actions */}
      <div className="topbar-actions">

        {/* Demo mode indicator */}
        {isOfflineDemo && (
          <span style={{
            fontSize: '10px', fontWeight: 700,
            background: 'rgba(245,158,11,0.1)',
            color: '#d97706',
            border: '1px solid rgba(245,158,11,0.2)',
            padding: '3px 8px', borderRadius: '20px',
            textTransform: 'uppercase', letterSpacing: '0.05em'
          }}>
            Demo
          </span>
        )}

        {/* Seed data button */}
        {transactions.length === 0 && (
          <button
            onClick={seedMockData}
            className="btn-ghost btn"
            style={{ height: '34px', fontSize: '12px', gap: '6px' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            Load Demo
          </button>
        )}

        {/* Export dropdown */}
        <div style={{ position: 'relative' }} ref={exportRef}>
          <button
            onClick={() => setExportOpen(!exportOpen)}
            className="icon-btn"
            title="Export data"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
          {exportOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Export Data
                </span>
              </div>
              <button
                onClick={() => { exportToCSV(); setExportOpen(false); }}
                className="dropdown-item"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Export as CSV
              </button>
              <button
                onClick={() => { exportToJSON(); setExportOpen(false); }}
                className="dropdown-item"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Export as JSON
              </button>
            </div>
          )}
        </div>

        {/* Notification bell */}
        <button className="icon-btn" title="Notifications" style={{ position: 'relative' }}>
          <span style={{
            position: 'absolute', top: '-2px', right: '-2px',
            width: '8px', height: '8px',
            background: 'var(--red)', borderRadius: '50%',
            border: '1.5px solid white'
          }} />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
          </svg>
        </button>

        {/* Vertical divider */}
        <div style={{ width: '1px', height: '24px', background: 'var(--border)' }} />

        {/* Profile dropdown */}
        <div style={{ position: 'relative' }} ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              cursor: 'pointer', background: 'none', border: 'none',
            }}
          >
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1 }}>
                {username || 'User'}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1 }}>
                Financial Manager
              </span>
            </div>
            <div className="avatar">{initials}</div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ color: 'var(--text-muted)' }}>
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {profileOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <span style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Logged in as
                </span>
                <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {username || 'User'}
                </span>
              </div>
              <button className="dropdown-item">My Profile</button>
              <button className="dropdown-item">Account Settings</button>
              <div style={{ borderTop: '1px solid var(--border)' }}>
                <button
                  onClick={() => { setProfileOpen(false); logout(); }}
                  className="dropdown-item danger"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}