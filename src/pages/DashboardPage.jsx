import { useEffect, useState } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useTransactions } from '../context/TransactionContext';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import HeroBanner from '../components/HeroBanner';
import MetricCard from '../components/MetricCard';
import AnalyticsCharts from '../components/AnalyticsCharts';
import TransactionTable from '../components/TransactionTable';
import TransactionDialog from '../components/TransactionDialog';
import EmptyState from '../components/EmptyState';
import { TrendingUp, TrendingDown, AccountBalanceWallet, Receipt } from '@mui/icons-material';
import FinancialAdvisor from '../components/FinancialAdvisor';

const DRAWER_WIDTH = 260;

export default function DashboardPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const { fetchTransactions, isModalOpen, totalIncome, totalExpenses, netBalance, transactions } = useTransactions();

  useEffect(() => { fetchTransactions(); }, [fetchTransactions]);

  const metrics = [
    {
      label: 'Net Balance',
      value: `${netBalance < 0 ? '-' : ''}$${Math.abs(netBalance).toFixed(2)}`,
      icon: <AccountBalanceWallet />,
      color: netBalance >= 0 ? '#00C853' : '#F43F5E',
      bg: netBalance >= 0 ? 'rgba(0,200,83,0.08)' : 'rgba(244,63,94,0.08)',
      trend: netBalance >= 0 ? '+' : '',
      sub: 'Current cash position',
    },
    {
      label: 'Total Income',
      value: `$${totalIncome.toFixed(2)}`,
      icon: <TrendingUp />,
      color: '#00C853',
      bg: 'rgba(0,200,83,0.08)',
      trend: '+',
      sub: 'All inflows recorded',
    },
    {
      label: 'Total Expenses',
      value: `$${totalExpenses.toFixed(2)}`,
      icon: <TrendingDown />,
      color: '#F43F5E',
      bg: 'rgba(244,63,94,0.08)',
      trend: '-',
      sub: 'All outflows recorded',
    },
    {
      label: 'Transactions',
      value: transactions.length,
      icon: <Receipt />,
      color: '#00B8D4',
      bg: 'rgba(0,184,212,0.08)',
      trend: '',
      sub: 'Total entries logged',
    },
  ];

  return (
    
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Sidebar
        drawerWidth={DRAWER_WIDTH}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: { md: `${DRAWER_WIDTH}px` },
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          overflow: 'hidden',
        }}
      >
        <TopBar
          drawerWidth={DRAWER_WIDTH}
          onMenuClick={() => setMobileOpen(true)}
        />

        <Box sx={{ flex: 1, p: { xs: 2, sm: 3, lg: 4 }, maxWidth: 1280, width: '100%', mx: 'auto' }}>
          {/* Hero Banner */}
          <HeroBanner />

          {/* Metric Cards */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' },
            gap: 2.5,
            mb: 3,
          }}>
            {metrics.map((m, i) => <MetricCard key={i} {...m} delay={i * 80} />)}
          </Box>

          {/* Empty state or charts + table */}
          {transactions.length === 0 ? (
            <EmptyState />
          ) : (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', xl: '1fr 1.6fr' }, gap: 3 }}>
              <AnalyticsCharts />
              <TransactionTable />
            </Box>
          )}
        </Box>
      </Box>

      {isModalOpen && <TransactionDialog />}
      <FinancialAdvisor />
    </Box>
  );
}