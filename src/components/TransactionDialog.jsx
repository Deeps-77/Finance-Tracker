// components/TransactionDialog.jsx
import { useEffect, useRef } from 'react';
import { useTransactions, CATEGORIES } from '../context/TransactionContext';

const ICONS = {
  Salary: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Freelance: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Food: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
    </svg>
  ),
  Utilities: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Entertainment: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Investments: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Shopping: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Other: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
  ),
};

export default function TransactionDialog() {
  const {
    description, setDescription, amount, setAmount,
    type, setType, category, setCategory,
    closeModal, handleCreateTransaction,
  } = useTransactions();

  const inputRef = useRef(null);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);

    const handleEscape = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeModal]);

  const handleTypeChange = (val) => {
    if (!val) return;
    setType(val);
    setCategory(val === 'INCOME' ? 'Salary' : 'Food');
  };

  const filteredCats = CATEGORIES.filter(c =>
    type === 'INCOME' ? c.type === 'INCOME' || c.name === 'Other' : c.type === 'EXPENSE'
  );

  return (
    /* Backdrop */
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
      }}
      onClick={e => { if (e.target === e.currentTarget) closeModal(); }}
    >
      <div
        className="card"
        style={{
          width: '100%', maxWidth: '480px',
          animation: 'slideUp 0.25s ease',
          overflow: 'hidden'
        }}
      >
        {/* Blue accent stripe */}
        <div style={{ height: '4px', background: 'var(--blue)' }} />

        {/* Header */}
        <div className="card-header">
          <div>
            <div className="card-title">New Transaction</div>
            <div className="card-subtitle">Record an income or expense</div>
          </div>
          <button
            onClick={closeModal}
            style={{
              width: '30px', height: '30px', borderRadius: '8px',
              background: 'var(--page-bg)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--text-muted)'
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="card-body">
          <form id="transaction-form" onSubmit={handleCreateTransaction} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            
            {/* Type selector */}
            <div className="tab-bar" style={{ width: '100%' }}>
              <button
                type="button"
                className={`tab${type === 'EXPENSE' ? ' active' : ''}`}
                onClick={() => handleTypeChange('EXPENSE')}
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                Expense
              </button>
              <button
                type="button"
                className={`tab${type === 'INCOME' ? ' active' : ''}`}
                onClick={() => handleTypeChange('INCOME')}
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                Income
              </button>
            </div>

            {/* Description & Amount */}
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Description <span style={{ color: '#ef4444' }}>*</span></label>
                <input
                  ref={inputRef}
                  type="text"
                  className="form-control"
                  placeholder="e.g. Salary, Rent…"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Amount ($) <span style={{ color: '#ef4444' }}>*</span></label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  className="form-control"
                  placeholder="0.00"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Category grid */}
            <div>
              <label className="form-label" style={{ marginBottom: '10px', display: 'block' }}>Category</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {filteredCats.map(cat => {
                  const IconComponent = ICONS[cat.name] || ICONS.Other;
                  const isSelected = category === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setCategory(cat.name)}
                      style={{
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center',
                        padding: '10px 6px', borderRadius: '8px',
                        cursor: 'pointer', transition: 'all 0.15s',
                        border: `2px solid ${isSelected ? cat.color : 'var(--border)'}`,
                        background: isSelected ? `${cat.color}14` : 'var(--page-bg)',
                        color: isSelected ? cat.color : 'var(--text-muted)',
                      }}
                    >
                      <IconComponent />
                      <span style={{ fontSize: '10px', fontWeight: 600, marginTop: '4px', color: isSelected ? cat.color : 'var(--text-secondary)' }}>
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div style={{ padding: '0 20px 20px', display: 'flex', gap: '12px' }}>
          <button
            type="button"
            onClick={closeModal}
            className="btn btn-ghost"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="transaction-form"
            className="btn btn-primary"
            style={{ flex: 2, justifyContent: 'center' }}
          >
            Save Entry
          </button>
        </div>
      </div>
    </div>
  );
}