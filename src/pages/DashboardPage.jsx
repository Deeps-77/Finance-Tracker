import { useEffect, useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/Topbar';
import MetricCard from '../components/MetricCard';
import AnalyticsCharts from '../components/AnalyticsCharts';
import MonthlyTarget from '../components/MonthlyTarget';
import TransactionTable from '../components/TransactionTable';
import TransactionDialog from '../components/TransactionDialog';
import EmptyState from '../components/EmptyState';
import FinancialAdvisor from '../components/FinancialAdvisor';
import HeroBanner from '../components/HeroBanner';

export default function DashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { fetchTransactions, isModalOpen, totalIncome, totalExpenses, netBalance, transactions } = useTransactions();

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const metrics = [
    {
      label: 'Net Balance',
      value: `${netBalance < 0 ? '-' : ''}$${Math.abs(netBalance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'wallet',
      colorClass: 'blue',
      trend: netBalance >= 0 ? 'up' : 'down',
      sub: `${netBalance >= 0 ? '↑' : '↓'} ${Math.abs(netBalance).toFixed(0)} this period`,
    },
    {
      label: 'Total Income',
      value: `$${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'trending-up',
      colorClass: 'green',
      trend: 'up',
      sub: '↑ Income recorded',
    },
    {
      label: 'Total Expenses',
      value: `$${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: 'trending-down',
      colorClass: 'red',
      trend: 'down',
      sub: '↓ Expenses tracked',
    },
    {
      label: 'Transactions',
      value: transactions.length.toString(),
      icon: 'receipt',
      colorClass: 'amber',
      trend: null,
      sub: 'All time records',
    },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main */}
      <div className="main-wrap">
        <TopBar onMenuClick={() => setMobileOpen(true)} />

        <main className="page-content">
          {/* Hero Banner */}
          <HeroBanner />

          {/* Stats */}
          <div className="stats-grid">
            {metrics.map((m, i) => (
              <MetricCard key={i} {...m} delay={i * 60} />
            ))}
          </div>

          {/* Body */}
          {transactions.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {/* Dashboard grid: left = charts + gauge, right = table */}
              <div className="dash-grid">
                {/* Statistics card (bar chart) */}
                <AnalyticsCharts />

                {/* Monthly Target gauge */}
                <MonthlyTarget />
              </div>

              {/* Full-width transactions table */}
              <TransactionTable />
            </>
          )}
        </main>
      </div>

      {/* Modals & Overlays */}
      {isModalOpen && <TransactionDialog />}
      <FinancialAdvisor />
    </div>
  );
}