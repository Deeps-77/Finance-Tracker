// components/EmptyState.jsx
import { useTransactions } from '../context/TransactionContext';

export default function EmptyState() {
  const { openModal, seedMockData } = useTransactions();

  return (
    <div className="card">
      <div style={{ padding: '60px 40px', textAlign: 'center' }}>
        <div style={{
          width: '72px', height: '72px',
          background: 'var(--blue-light)',
          borderRadius: '18px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
          animation: 'float 3s ease-in-out infinite'
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Start tracking your finances
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 28px', lineHeight: 1.6 }}>
          Log your income and expenses to unlock statistics, category breakdowns, and personalized tips from the AI financial advisor.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={openModal}
            className="btn btn-primary"
            style={{ height: '44px', fontSize: '14px' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add First Entry
          </button>
          <button
            onClick={seedMockData}
            className="btn btn-ghost"
            style={{ height: '44px', fontSize: '14px' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            Load Demo Data
          </button>
        </div>
      </div>
    </div>
  );
}