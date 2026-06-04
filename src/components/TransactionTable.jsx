// components/TransactionTable.jsx
import { useState } from 'react';
import { useTransactions, CATEGORIES } from '../context/TransactionContext';

export default function TransactionTable() {
  const {
    filteredTransactions, isLoading,
    searchQuery, setSearchQuery,
    selectedCategoryFilter, setSelectedCategoryFilter,
    handleDeleteTransaction, openModal, transactions,
  } = useTransactions();

  const [confirmId, setConfirmId] = useState(null);

  const getCategoryColor = (catName) =>
    CATEGORIES.find(c => c.name.toLowerCase() === catName?.toLowerCase())?.color || '#94A3B8';

  return (
    <div className="tailadmin-card">
      <div className="p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Ledger</p>
            <h3 className="text-base font-extrabold tracking-tight text-gray-900">
              Transactions
              <span className="ml-2 inline-flex rounded-lg bg-brand-50 px-2 py-0.5 align-middle text-[11px] font-bold text-brand-500">
                {transactions.length}
              </span>
            </h3>
          </div>
          <button
            onClick={openModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-4 py-2 text-sm font-bold text-white shadow-theme-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Entry
          </button>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="tailadmin-input pl-9"
              />
            </div>
          </div>
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="tailadmin-input cursor-pointer sm:w-44"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500" />
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm font-bold text-gray-500">
              {searchQuery ? 'No matching transactions' : 'No transactions yet'}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {searchQuery ? 'Try a different search term' : 'Click "Add Entry" to get started'}
            </p>
          </div>
        ) : (
          <div className="max-h-[420px] overflow-x-auto overflow-y-auto rounded-2xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10 bg-gray-50/95 backdrop-blur-sm">
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">Description</th>
                  <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">Category</th>
                  <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">Amount</th>
                  <th className="w-16 px-4 py-3 text-right text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredTransactions.map((t, i) => {
                  const catColor = getCategoryColor(t.category);
                  return (
                    <tr key={t.id} className="animate-fade-up transition-colors hover:bg-gray-50/70" style={{ animationDelay: `${i * 30}ms` }}>
                      <td className="px-4 py-3">
                        <p className="max-w-[220px] truncate text-sm font-semibold text-gray-900">
                          {t.description}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-block rounded-lg px-2 py-0.5 text-[11px] font-bold"
                          style={{ backgroundColor: `${catColor}18`, color: catColor, border: `1px solid ${catColor}28` }}
                        >
                          {t.category || 'Other'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`font-mono text-sm font-extrabold ${t.type === 'INCOME' ? 'text-success' : 'text-error'}`}>
                          {t.type === 'INCOME' ? '+' : '-'}${Number(t.amount).toFixed(2)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {confirmId === t.id ? (
                          <div className="flex gap-1 justify-end">
                            <button
                              onClick={() => { handleDeleteTransaction(t.id); setConfirmId(null); }}
                              className="rounded-md bg-error px-2 py-1 text-[10px] font-bold text-white transition-colors hover:opacity-90"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => setConfirmId(null)}
                              className="rounded-md bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-500 transition-colors hover:bg-gray-200"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmId(t.id)}
                            className="rounded-lg p-1.5 text-gray-400 transition-all hover:bg-error/10 hover:text-error"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}