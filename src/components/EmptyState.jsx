// components/EmptyState.jsx
import { useTransactions } from '../context/TransactionContext';

export default function EmptyState() {
  const { openModal, seedMockData } = useTransactions();

  return (
    <div className="tailadmin-card">
      <div className="px-6 py-12 text-center">
        <div className="mb-5 inline-flex h-20 w-20 animate-float items-center justify-center rounded-2xl border border-brand-100 bg-brand-50">
          <svg className="h-9 w-9 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>

        <h3 className="mb-2 text-xl font-extrabold tracking-tight text-gray-900">
          Start tracking your finances
        </h3>
        <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-gray-500">
          Record your income and expenses to get rich analytics, spending insights, and a clear picture of your financial health.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={openModal}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 font-bold text-white shadow-theme-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add First Transaction
          </button>
          <button
            onClick={seedMockData}
            className="inline-flex items-center gap-2 rounded-xl border border-brand-200 px-5 py-2.5 font-bold text-brand-500 transition-all duration-200 hover:bg-brand-50"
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