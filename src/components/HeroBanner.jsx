// components/HeroBanner.jsx
import { useTransactions } from '../context/TransactionContext';
import { useAuth } from '../context/AuthContext';

export default function HeroBanner() {
  const { netBalance, totalExpenses, openModal } = useTransactions();
  const { username } = useAuth();
  const BUDGET = 3000;
  const budgetPct = Math.min((totalExpenses / BUDGET) * 100, 100);

  const budgetColor = budgetPct < 60 ? 'var(--blue)' : budgetPct < 85 ? '#f59e0b' : 'var(--red)';

  return (
    <div className="hero-banner" style={{ marginBottom: '24px' }}>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            {/* Greeting */}
            <div style={{
              fontSize: '12px', fontWeight: 600, textTransform: 'uppercase',
              letterSpacing: '0.08em', color: 'rgba(255,255,255,0.65)', marginBottom: '8px'
            }}>
              Welcome back, {username || 'User'} 👋
            </div>

            {/* Balance */}
            <div style={{ fontSize: '38px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'white', lineHeight: 1.1, marginBottom: '8px' }}>
              {netBalance < 0 ? '-' : ''}${Math.abs(netBalance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>

            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px', lineHeight: 1.5, maxWidth: '420px' }}>
              Net balance — overview of your active cash flow and monthly budget allocation.
            </p>

            {/* Budget progress */}
            {/* <div style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '10px', padding: '14px 16px',
              maxWidth: '400px', backdropFilter: 'blur(4px)',
              border: '1px solid rgba(255,255,255,0.12)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.8)', marginBottom: '8px' }}>
                <span>Monthly Budget Limit</span>
                <span>${totalExpenses.toFixed(2)} / ${BUDGET.toLocaleString()}</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.15)', borderRadius: '99px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: '99px',
                  background: budgetColor === 'var(--blue)' ? 'rgba(255,255,255,0.8)' : budgetColor,
                  width: `${budgetPct}%`,
                  transition: 'width 0.7s ease'
                }} />
              </div>
            </div> */}
          </div>

          <button
            onClick={openModal}
            className="btn"
            style={{
              background: 'white', color: 'var(--blue)',
              fontWeight: 600, fontSize: '14px',
              padding: '0 20px', height: '44px',
              borderRadius: '10px',
              boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
              transition: 'transform 0.15s, box-shadow 0.15s',
              alignSelf: 'flex-start',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.15)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Transaction
          </button>
        </div>
      </div>
    </div>
  );
}