import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TransactionProvider } from './context/TransactionContext'
import { AdvisorProvider } from './context/AdvisorContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

function AppContent() {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? (
    <TransactionProvider>
      <AdvisorProvider>
        <DashboardPage />
      </AdvisorProvider>
    </TransactionProvider>
  ) : (
    <LoginPage />
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}