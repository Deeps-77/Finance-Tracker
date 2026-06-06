import { ThemeCustomProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TransactionProvider } from './context/TransactionContext';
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
    <ThemeCustomProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeCustomProvider>
  );
}