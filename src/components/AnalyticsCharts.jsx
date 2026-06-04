// components/AnalyticsCharts.jsx
import { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useTransactions, CATEGORIES } from '../context/TransactionContext';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1E293B] rounded-xl p-2 shadow-xl border border-white/10">
      <p className="text-white/60 text-[10px] font-bold mb-0.5">{payload[0].name}</p>
      <p className="text-white text-sm font-extrabold font-mono">${Number(payload[0].value).toFixed(2)}</p>
    </div>
  );
};

export default function AnalyticsCharts() {
  const { transactions, totalIncome, totalExpenses } = useTransactions();
  const [tab, setTab] = useState('overview');

  const overviewData = [
    { name: 'Income', value: totalIncome, fill: '#00C853' },
    { name: 'Expenses', value: totalExpenses, fill: '#F43F5E' },
  ];

  const categoryData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'EXPENSE');
    return CATEGORIES.map(cat => ({
      name: cat.name, color: cat.color,
      value: Number(expenses.filter(t => t.category === cat.name).reduce((s, t) => s + t.amount, 0).toFixed(2)),
    })).filter(c => c.value > 0);
  }, [transactions]);

  const totalCategorySpend = categoryData.reduce((s, c) => s + c.value, 0);

  return (
    <div className="bg-white rounded-xl border border-divider shadow-card">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">Analytics</p>
            <h3 className="text-base font-extrabold tracking-tight text-text-primary">Financial Insights</h3>
          </div>
          <div className="flex gap-1 p-0.5 bg-black/5 rounded-xl">
            <button
              onClick={() => setTab('overview')}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${tab === 'overview' ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:bg-black/5'}`}
            >
              Overview
            </button>
            <button
              onClick={() => setTab('categories')}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${tab === 'categories' ? 'bg-primary text-white shadow-sm' : 'text-text-secondary hover:bg-black/5'}`}
            >
              Categories
            </button>
          </div>
        </div>

        {/* Overview Tab */}
        {tab === 'overview' ? (
          <div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={overviewData} barSize={48}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#CBD5E1', fontSize: 10 }} axisLine={false} tickLine={false} width={60} tickFormatter={v => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)', radius: 8 }} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {overviewData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-4 justify-center">
              {overviewData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.fill }} />
                  <span className="text-xs font-bold text-text-secondary">{d.name}</span>
                  <span className="text-xs font-extrabold font-mono text-text-primary">${d.value.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : categoryData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm font-bold text-text-secondary">No expense categories yet</p>
            <p className="text-xs text-text-disabled">Record expenses to see the breakdown</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Tooltip content={<CustomTooltip />} />
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {categoryData.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2">
              {categoryData.map(c => {
                const pct = totalCategorySpend > 0 ? ((c.value / totalCategorySpend) * 100).toFixed(0) : 0;
                return (
                  <div key={c.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                    <span className="text-xs font-bold text-text-secondary flex-1">{c.name}</span>
                    <span className="text-xs font-extrabold font-mono text-text-primary">${c.value.toFixed(0)}</span>
                    <span className="text-[10px] font-bold text-text-disabled w-8 text-right">{pct}%</span>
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