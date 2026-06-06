// components/AnalyticsCharts.jsx
import { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useTransactions, CATEGORIES } from '../context/TransactionContext';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card" style={{ padding: '10px 14px', minWidth: '120px' }}>
      <p style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '4px' }}>
        {payload[0].name}
      </p>
      <p style={{ fontSize: '15px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
        ${Number(payload[0].value).toFixed(2)}
      </p>
    </div>
  );
};

export default function AnalyticsCharts() {
  const { transactions, totalIncome, totalExpenses } = useTransactions();
  const [tab, setTab] = useState('overview');

  const overviewData = [
    { name: 'Income', value: totalIncome, fill: '#465fff' },
    { name: 'Expenses', value: totalExpenses, fill: '#80caee' },
  ];

  const categoryData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'EXPENSE');
    return CATEGORIES.map(cat => ({
      name: cat.name,
      color: cat.color,
      value: Number(expenses.filter(t => t.category === cat.name).reduce((s, t) => s + t.amount, 0).toFixed(2)),
    })).filter(c => c.value > 0);
  }, [transactions]);

  const totalCategorySpend = categoryData.reduce((s, c) => s + c.value, 0);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="card-header">
        <div>
          <div className="card-title">Statistics</div>
          <div className="card-subtitle">Financial breakdown</div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <div className="tab-bar" style={{ marginBottom: 0 }}>
            <button
              className={`tab${tab === 'overview' ? ' active' : ''}`}
              onClick={() => setTab('overview')}
              style={{ padding: '5px 12px', fontSize: '12px' }}
            >
              Overview
            </button>
            <button
              className={`tab${tab === 'categories' ? ' active' : ''}`}
              onClick={() => setTab('categories')}
              style={{ padding: '5px 12px', fontSize: '12px' }}
            >
              Categories
            </button>
          </div>
        </div>
      </div>

      <div className="card-body" style={{ flex: 1 }}>
        {tab === 'overview' ? (
          <div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={overviewData} barSize={48}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#9ca3af', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={60}
                  tickFormatter={v => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(70,95,255,0.04)', radius: 4 }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {overviewData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', borderTop: '1px solid var(--border)', paddingTop: '16px', marginTop: '12px' }}>
              {overviewData.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: d.fill }} />
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>{d.name}</span>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    ${d.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : categoryData.length === 0 ? (
          <div className="empty">
            <p style={{ fontSize: '14px', fontWeight: 600 }}>No expense categories recorded</p>
            <p style={{ fontSize: '12px', marginTop: '4px' }}>Add expense transactions to see category analysis</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Tooltip content={<CustomTooltip />} />
                <Pie
                  data={categoryData}
                  cx="50%" cy="50%"
                  innerRadius={55} outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((c, i) => (
                    <Cell key={i} fill={c.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border)', paddingTop: '14px', maxHeight: '160px', overflowY: 'auto' }}>
              {categoryData.map(c => {
                const pct = totalCategorySpend > 0 ? ((c.value / totalCategorySpend) * 100).toFixed(0) : 0;
                return (
                  <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', fontWeight: 500 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: c.color, flexShrink: 0 }} />
                      <span style={{ color: 'var(--text-secondary)' }}>{c.name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>${c.value.toFixed(2)}</span>
                      <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', background: 'var(--page-bg)', padding: '2px 6px', borderRadius: '4px', minWidth: '36px', textAlign: 'center' }}>
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}