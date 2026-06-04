// components/TransactionDialog.jsx
import { useEffect, useRef } from 'react';
import { useTransactions, CATEGORIES } from '../context/TransactionContext';

const ICONS = {
  Salary: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Freelance: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Food: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6m10 0l1.5-6m-10 0h10M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z" />
    </svg>
  ),
  Utilities: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Entertainment: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Investments: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Shopping: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Other: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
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
  const dialogRef = useRef(null);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
    dialogRef.current?.showModal();
    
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
    <dialog
      ref={dialogRef}
      onClose={closeModal}
      className="fixed inset-0 z-50 w-full max-w-md bg-transparent p-0 backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm open:flex open:items-center open:justify-center"
    >
      <div className="tailadmin-card-soft w-full max-w-md overflow-hidden animate-fade-up">
        <div className="h-1 bg-brand-500" />

        <div className="px-6 pt-6 pb-4 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-gray-900">
              New Transaction
            </h2>
            <p className="text-xs font-medium text-gray-500">
              Record income or expense details
            </p>
          </div>
          <button
            onClick={closeModal}
            className="rounded-xl bg-gray-100 p-2 transition-colors hover:bg-gray-200"
          >
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form id="transaction-form" onSubmit={handleCreateTransaction} className="px-6 pb-6 flex flex-col gap-5">
          <div className="flex gap-2 rounded-xl bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => handleTypeChange('EXPENSE')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-sm font-bold transition-all ${
                type === 'EXPENSE'
                  ? 'bg-white text-error shadow-theme-xs'
                  : 'text-gray-500 hover:bg-white/70'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              Expense
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('INCOME')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-sm font-bold transition-all ${
                type === 'INCOME'
                  ? 'bg-white text-success shadow-theme-xs'
                  : 'text-gray-500 hover:bg-white/70'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              Income
            </button>
          </div>

          {/* Description & Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_120px] gap-3">
            <div>
              <input
                ref={inputRef}
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="tailadmin-input"
              />
            </div>
            <div>
              <input
                type="number"
                step="0.01"
                min="0.01"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="tailadmin-input font-mono font-bold"
              />
            </div>
          </div>

          {/* Category Grid */}
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
              Category
            </label>
            <div className="grid grid-cols-4 gap-2">
              {filteredCats.map(cat => {
                const IconComponent = ICONS[cat.name] || ICONS.Other;
                const isSelected = category === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setCategory(cat.name)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
                      isSelected
                        ? 'border-2 shadow-theme-xs'
                        : 'border-2 border-transparent bg-gray-100 hover:bg-gray-200'
                    }`}
                    style={{
                      borderColor: isSelected ? `${cat.color}80` : 'transparent',
                      backgroundColor: isSelected ? `${cat.color}12` : undefined,
                    }}
                  >
                    <div style={{ color: isSelected ? cat.color : '#94A3B8' }}>
                      <IconComponent />
                    </div>
                    <span className="text-[11px] font-bold mt-1" style={{ color: isSelected ? cat.color : '#64748B' }}>
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </form>

        <div className="px-6 pb-6 flex gap-3">
          <button
            type="button"
            onClick={closeModal}
            className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-bold text-gray-500 transition-colors hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="transaction-form"
            className="flex-[2] rounded-xl bg-brand-500 py-2.5 text-sm font-bold text-white shadow-theme-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600"
          >
            Save Transaction
          </button>
        </div>
      </div>
    </dialog>
  );
}