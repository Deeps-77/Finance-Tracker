// components/EmptyState.jsx
import { useTransactions } from '../context/TransactionContext';

export default function EmptyState() {
  const { openModal, seedMockData } = useTransactions();

  return (
    <div className="bg-white rounded-xl border border-divider shadow-card bg-gradient-to-br from-white to-success/5">
      <div className="py-12 px-6 text-center">
        {/* Animated Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 mb-5 animate-float">
          <svg className="w-9 h-9 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>

        <h3 className="text-xl font-extrabold tracking-tight text-text-primary mb-2">
          Start tracking your finances
        </h3>
        <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed mb-6">
          Record your income and expenses to get rich analytics, spending insights, and a clear picture of your financial health.
        </p>

        <div className="flex justify-center gap-3 flex-wrap">
          <button
            onClick={openModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-glow hover:shadow-glowHover hover:-translate-y-0.5 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add First Transaction
          </button>
          <button
            onClick={seedMockData}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary/30 text-primary font-bold rounded-xl hover:bg-primary/10 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            Load Demo Data
          </button>
        </div>
      </div>
    </div>
  );
}