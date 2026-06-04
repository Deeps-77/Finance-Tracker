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
    <div className="tailadmin-card animate-fade-up transition-all duration-300 hover:-translate-y-0.5 hover:shadow-theme-sm" style={{ animationDelay: `${delay}ms` }}>
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">{label}</span>
          <div className="rounded-xl p-2" style={{ backgroundColor: bg }}>
            <Icon name={icon} className="h-4 w-4" style={{ color }} />
          </div>
        </div>
        <div className="mb-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl" style={{ color }}>{value}</div>
        <p className="text-xs font-medium text-gray-500">{sub}</p>
      </div>
    </div>
  );
}