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
    CATEGORIES.find(c => c.name.toLowerCase() === catName?.toLowerCase())?.color || '#9ca3af';

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">
            Recent Transactions
            <span style={{
              marginLeft: '8px', fontSize: '11px', fontWeight: 700,
              background: 'var(--blue-light)', color: 'var(--blue)',
              padding: '2px 8px', borderRadius: '20px',
              verticalAlign: 'middle'
            }}>
              {transactions.length}
            </span>
          </div>
          <div className="card-subtitle">All time transaction history</div>
        </div>
        <button
          onClick={openModal}
          className="btn btn-primary"
          style={{ gap: '6px' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Entry
        </button>
      </div>

      {/* Filters */}
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '180px' }}>
          <svg style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="form-control"
            style={{ paddingLeft: '32px', fontSize: '13px' }}
          />
        </div>
        <select
          value={selectedCategoryFilter}
          onChange={e => setSelectedCategoryFilter(e.target.value)}
          className="form-control"
          style={{ width: '160px', fontSize: '13px' }}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="empty">
          <div style={{ width: '28px', height: '28px', border: '2px solid var(--blue-light)', borderTopColor: 'var(--blue)', borderRadius: '50%', animation: 'spin 0.7s linear infinite', margin: '0 auto' }} />
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="empty">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }}>
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {searchQuery ? 'No matching transactions' : 'No transactions yet'}
          </p>
          <p style={{ fontSize: '12px', marginTop: '4px' }}>
            {searchQuery ? 'Try different search terms' : 'Add some to get started!'}
          </p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="tx-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t, i) => {
                const catColor = getCategoryColor(t.category);
                const isIncome = t.type?.toLowerCase() === 'income' || t.type === 'INCOME';
                return (
                  <tr key={t.id || i}>
                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{i + 1}</td>
                    <td>
                      <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                        {t.description || '—'}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        display: 'inline-block', padding: '3px 10px', borderRadius: '6px',
                        fontSize: '11px', fontWeight: 600,
                        background: `${catColor}18`, color: catColor,
                        border: `1px solid ${catColor}28`
                      }}>
                        {t.category || 'Other'}
                      </span>
                    </td>
                    <td>
                      <span className={`tx-type-badge ${isIncome ? 'income' : 'expense'}`}>
                        {t.type || 'N/A'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }} className={`tx-amount ${isIncome ? 'income' : 'expense'}`}>
                      {isIncome ? '+' : '-'}${Math.abs(t.amount || 0).toFixed(2)}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {confirmId === t.id ? (
                        <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => { handleDeleteTransaction(t.id); setConfirmId(null); }}
                            className="btn btn-danger"
                            style={{ height: '28px', padding: '0 10px', fontSize: '12px' }}
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => setConfirmId(null)}
                            className="btn btn-ghost"
                            style={{ height: '28px', padding: '0 10px', fontSize: '12px' }}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmId(t.id)}
                          style={{
                            padding: '4px', background: 'none', border: 'none',
                            cursor: 'pointer', color: 'var(--text-muted)',
                            borderRadius: '6px', transition: 'all 0.15s',
                          }}
                          title="Delete"
                          onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.color = '#dc2626'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14H6L5 6M8 6V4h8v2" />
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
  );
}