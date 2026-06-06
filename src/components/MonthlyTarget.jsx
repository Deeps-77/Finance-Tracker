// components/MonthlyTarget.jsx
import { useTransactions } from '../context/TransactionContext';

function GaugeChart({ pct }) {
  const r = 80, cx = 110, cy = 100;
  const startAngle = -Math.PI;
  const endAngle = 0;
  const filledAngle = startAngle + (endAngle - startAngle) * Math.min(pct / 100, 1);

  const describeArc = (sA, eA) => {
    const x1 = cx + r * Math.cos(sA), y1 = cy + r * Math.sin(sA);
    const x2 = cx + r * Math.cos(eA), y2 = cy + r * Math.sin(eA);
    const lg = eA - sA > Math.PI ? 1 : 0;
    return `M${x1},${y1} A${r},${r} 0 ${lg} 1 ${x2},${y2}`;
  };

  return (
    <svg viewBox="0 0 220 120" style={{ width: '220px', height: '120px' }}>
      <path d={describeArc(startAngle, endAngle)} fill="none" stroke="#e5e7eb" strokeWidth="14" strokeLinecap="round" />
      <path d={describeArc(startAngle, filledAngle)} fill="none" stroke="#465fff" strokeWidth="14" strokeLinecap="round" />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="22" fontWeight="700" fontFamily="Space Grotesk, sans-serif" fill="#1a1d1f">
        {pct.toFixed(2)}%
      </text>
      <rect x={cx - 20} y={cy + 6} width={40} height={16} rx={8} fill="#dcfce7" />
      <text x={cx} y={cy + 17} textAnchor="middle" fontSize="10" fill="#15803d" fontWeight="600">+10%</text>
    </svg>
  );
}

export default function MonthlyTarget() {
  const { totalIncome, totalExpenses } = useTransactions();
  const income = totalIncome || 0;
  const expenses = totalExpenses || 0;
  const pct = income > 0 ? Math.min((income / (income + expenses)) * 100, 100) : 0;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Monthly Target</div>
          <div className="card-subtitle">Target you've set for each month</div>
        </div>
      </div>

      <div className="gauge-wrap">
        <GaugeChart pct={pct} />
        <div className="gauge-desc">
          {income > 0
            ? `You have $${income.toFixed(0)} in total income. Keep up your good work!`
            : 'Add transactions to see your progress.'}
        </div>
      </div>

      <div className="gauge-stats">
        <div className="gauge-stat">
          <div className="gauge-stat-label">Target</div>
          <div className="gauge-stat-val">
            ${(income * 0.8).toFixed(0)}{' '}
            <span style={{ color: 'var(--red)', fontSize: '12px' }}>↓</span>
          </div>
        </div>
        <div className="gauge-stat">
          <div className="gauge-stat-label">Revenue</div>
          <div className="gauge-stat-val">
            ${income.toFixed(0)}{' '}
            <span style={{ color: 'var(--green)', fontSize: '12px' }}>↑</span>
          </div>
        </div>
        <div className="gauge-stat">
          <div className="gauge-stat-label">Today</div>
          <div className="gauge-stat-val">
            ${(income * 0.1).toFixed(0)}{' '}
            <span style={{ color: 'var(--green)', fontSize: '12px' }}>↑</span>
          </div>
        </div>
      </div>
    </div>
  );
}
