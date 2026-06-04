// components/HeroBanner.jsx
import { useTransactions } from '../context/TransactionContext';

export default function HeroBanner() {
  const { netBalance, totalExpenses, openModal } = useTransactions();
  const BUDGET = 3000;
  const budgetPct = Math.min((totalExpenses / BUDGET) * 100, 100);
  const budgetColor = budgetPct < 60 ? '#465FFF' : budgetPct < 85 ? '#F79009' : '#F04438';

  return (
    <div className="tailadmin-card-soft relative mb-6 overflow-hidden p-6 sm:p-8">
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-brand-300/20 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-500">
            Current Balance
          </div>
          <div className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${netBalance >= 0 ? 'text-gray-900' : 'text-error'}`}>
            {netBalance < 0 ? '-' : ''}${Math.abs(netBalance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
            A TailAdmin-style overview of your cash flow, with a sharp surface hierarchy and a compact budget indicator for quick decisions.
          </p>

          <div className="mt-5 max-w-md rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-gray-500">
              <span>Monthly Budget</span>
              <span style={{ color: budgetColor }}>${totalExpenses.toFixed(0)} / ${BUDGET.toLocaleString()}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${budgetPct}%`, backgroundColor: budgetColor }} />
            </div>
          </div>
        </div>

        <button
          onClick={openModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-theme-sm transition hover:bg-brand-600 hover:-translate-y-0.5"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Transaction
        </button>
      </div>
    </div>
  );
}