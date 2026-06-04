// components/HeroBanner.jsx
import { useTransactions } from '../context/TransactionContext';

export default function HeroBanner() {
  const { netBalance, totalExpenses, openModal } = useTransactions();
  const BUDGET = 3000;
  const budgetPct = Math.min((totalExpenses / BUDGET) * 100, 100);
  const budgetColor = budgetPct < 60 ? '#00C853' : budgetPct < 85 ? '#F59E0B' : '#F43F5E';

  return (
    <div className="relative rounded-xl bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#0a2818] p-6 sm:p-8 mb-6 overflow-hidden shadow-lg">
      {/* Animated background orbs */}
      <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-primary/12 blur-3xl animate-pulse-slow" />
      <div className="absolute -bottom-10 left-1/3 w-48 h-48 rounded-full bg-secondary/8 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
            </svg>
            <span className="text-white/50 text-xs font-bold tracking-wider uppercase">Current Balance</span>
          </div>
          <div className={`text-4xl sm:text-5xl font-extrabold tracking-tighter font-mono ${netBalance >= 0 ? 'text-white' : 'text-error'}`}>
            {netBalance < 0 ? '-' : ''}${Math.abs(netBalance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>

          {/* Budget Progress */}
          <div className="mt-4 max-w-xs">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-white/40 font-semibold">Monthly Budget</span>
              <span className="font-bold" style={{ color: budgetColor }}>${totalExpenses.toFixed(0)} / ${BUDGET.toLocaleString()}</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${budgetPct}%`, backgroundColor: budgetColor }} />
            </div>
          </div>
        </div>

        <button
          onClick={openModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-glow hover:shadow-glowHover hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Transaction
        </button>
      </div>
    </div>
  );
}