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
    <div className="bg-white rounded-xl border border-divider shadow-card">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div>
            <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">Ledger</p>
            <h3 className="text-base font-extrabold tracking-tight text-text-primary">
              Transactions
              <span className="ml-2 px-2 py-0.5 rounded-lg bg-success/10 text-success-dark text-[11px] font-bold align-middle">
                {transactions.length}
              </span>
            </h3>
          </div>
          <button
            onClick={openModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm rounded-xl shadow-glow hover:shadow-glowHover hover:-translate-y-0.5 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Entry
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex-1">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-disabled" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
          </div>
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer sm:w-40"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm font-bold text-text-secondary">
              {searchQuery ? 'No matching transactions' : 'No transactions yet'}
            </p>
            <p className="text-xs text-text-disabled mt-1">
              {searchQuery ? 'Try a different search term' : 'Click "Add Entry" to get started'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[420px] overflow-y-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-gray-50/95 backdrop-blur-sm z-10">
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-[11px] font-bold text-text-secondary uppercase tracking-wider">Description</th>
                  <th className="text-left py-3 px-4 text-[11px] font-bold text-text-secondary uppercase tracking-wider">Category</th>
                  <th className="text-left py-3 px-4 text-[11px] font-bold text-text-secondary uppercase tracking-wider">Amount</th>
                  <th className="text-right py-3 px-4 text-[11px] font-bold text-text-secondary uppercase tracking-wider w-16"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredTransactions.map((t, i) => {
                  const catColor = getCategoryColor(t.category);
                  return (
                    <tr key={t.id} className="hover:bg-gray-50/50 transition-colors animate-fade-up" style={{ animationDelay: `${i * 30}ms` }}>
                      <td className="py-3 px-4">
                        <p className="text-sm font-semibold text-text-primary truncate max-w-[200px]">
                          {t.description}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className="inline-block px-2 py-0.5 rounded-lg text-[11px] font-bold"
                          style={{ backgroundColor: `${catColor}18`, color: catColor, border: `1px solid ${catColor}28` }}
                        >
                          {t.category || 'Other'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-sm font-extrabold font-mono ${t.type === 'INCOME' ? 'text-success' : 'text-error'}`}>
                          {t.type === 'INCOME' ? '+' : '-'}${Number(t.amount).toFixed(2)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {confirmId === t.id ? (
                          <div className="flex gap-1 justify-end">
                            <button
                              onClick={() => { handleDeleteTransaction(t.id); setConfirmId(null); }}
                              className="px-2 py-1 text-[10px] font-bold text-white bg-error rounded-md hover:bg-error-dark transition-colors"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => setConfirmId(null)}
                              className="px-2 py-1 text-[10px] font-bold text-text-secondary bg-black/5 rounded-md hover:bg-black/10 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmId(t.id)}
                            className="p-1.5 rounded-lg text-text-disabled hover:text-error hover:bg-error/10 transition-all"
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