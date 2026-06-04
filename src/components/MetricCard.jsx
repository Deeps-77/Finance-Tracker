// components/MetricCard.jsx
const Icon = ({ name, className }) => {
  const icons = {
    wallet: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10H2V6a2 2 0 012-2h14a2 2 0 012 2v4h-1m-8 0h8M9 16h8M6 16h.01M21 10v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6" />,
    'trending-up': <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
    'trending-down': <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />,
    receipt: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />,
  };
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">{icons[name]}</svg>;
};

export default function MetricCard({ label, value, icon, color, bg, sub, delay = 0 }) {
  return (
    <div className="rounded-xl bg-white border border-divider shadow-card hover:shadow-hover hover:-translate-y-0.5 transition-all duration-300 animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">{label}</span>
          <div className="p-2 rounded-xl" style={{ backgroundColor: bg }}>
            <Icon name={icon} className="w-4 h-4" style={{ color }} />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono mb-1" style={{ color }}>{value}</div>
        <p className="text-xs font-medium text-text-disabled">{sub}</p>
      </div>
    </div>
  );
}