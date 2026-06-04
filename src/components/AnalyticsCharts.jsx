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
    <div className="tailadmin-card">
      <div className="p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">Analytics</p>
            <h3 className="text-base font-extrabold tracking-tight text-gray-900">Financial Insights</h3>
          </div>
          <div className="flex gap-1 rounded-xl bg-gray-100 p-0.5">
            <button
              onClick={() => setTab('overview')}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${tab === 'overview' ? 'bg-white text-gray-900 shadow-theme-xs' : 'text-gray-500 hover:bg-white/70'}`}
            >
              Overview
            </button>
            <button
              onClick={() => setTab('categories')}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${tab === 'categories' ? 'bg-white text-gray-900 shadow-theme-xs' : 'text-gray-500 hover:bg-white/70'}`}
            >
              Categories
            </button>
          </div>
        </div>

        {tab === 'overview' ? (
          <div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={overviewData} barSize={48}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,24,40,0.06)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#667085', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#98A2B3', fontSize: 10 }} axisLine={false} tickLine={false} width={60} tickFormatter={v => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)', radius: 8 }} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {overviewData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 flex justify-center gap-4">
              {overviewData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.fill }} />
                  <span className="text-xs font-bold text-gray-500">{d.name}</span>
                  <span className="font-mono text-xs font-extrabold text-gray-900">${d.value.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : categoryData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm font-bold text-gray-500">No expense categories yet</p>
            <p className="text-xs text-gray-400">Record expenses to see the breakdown</p>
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
                    <span className="flex-1 text-xs font-bold text-gray-500">{c.name}</span>
                    <span className="font-mono text-xs font-extrabold text-gray-900">${c.value.toFixed(0)}</span>
                    <span className="w-8 text-right text-[10px] font-bold text-gray-400">{pct}%</span>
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