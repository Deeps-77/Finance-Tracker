import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useAuth } from './AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090';
const TransactionContext = createContext(null);

export const CATEGORIES = [
  { name: 'Salary',        color: '#00C853', type: 'INCOME'  },
  { name: 'Freelance',     color: '#00BFA5', type: 'INCOME'  },
  { name: 'Food',          color: '#FF6D00', type: 'EXPENSE' },
  { name: 'Utilities',     color: '#2979FF', type: 'EXPENSE' },
  { name: 'Entertainment', color: '#AA00FF', type: 'EXPENSE' },
  { name: 'Investments',   color: '#FF4081', type: 'EXPENSE' },
  { name: 'Shopping',      color: '#F43F5E', type: 'EXPENSE' },
  { name: 'Other',         color: '#90A4AE', type: 'EXPENSE' },
];

export function TransactionProvider({ children }) {
  const { authHeader } = useAuth();

  const [transactions, setTransactions]               = useState([]);
  const [searchQuery, setSearchQuery]                 = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [isModalOpen, setIsModalOpen]                 = useState(false);
  const [description, setDescription]                 = useState('');
  const [amount, setAmount]                           = useState('');
  const [type, setType]                               = useState('EXPENSE');
  const [category, setCategory]                       = useState('Other');
  const [isLoading, setIsLoading]                     = useState(false);
  const [toasts, setToasts]                           = useState([]);
  const [isOfflineDemo, setIsOfflineDemo]             = useState(false);

  const addToast = useCallback((message, variant = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, variant }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const parseTransaction = useCallback((t) => {
    if (!t.description) return { ...t, category: 'Other', description: '' };
    const match = t.description.match(/^([^:]+):\s*(.*)$/);
    if (match) {
      const cleanCatName = match[1].trim();
      const valid = CATEGORIES.some(c => c.name.toLowerCase() === cleanCatName.toLowerCase());
      if (valid) {
        const matchedCategory = CATEGORIES.find(c => c.name.toLowerCase() === cleanCatName.toLowerCase());
        return { ...t, category: matchedCategory.name, description: match[2].trim() };
      }
    }
    return { ...t, category: t.category || 'Other', description: t.description };
  }, []);

  const fetchTransactions = useCallback(async () => {
    if (!authHeader) return;
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/transactions`, {
        headers: { Authorization: authHeader },
      });
      if (response.ok) {
        const data = await response.json();
        setTransactions(data.map(parseTransaction));
        setIsOfflineDemo(false);
      } else throw new Error('Server error');
    } catch {
      addToast('Backend offline. Running in Demo Mode.', 'error');
      setIsOfflineDemo(true);
    } finally {
      setIsLoading(false);
    }
  }, [authHeader, addToast, parseTransaction]);

  const handleCreateTransaction = useCallback(async (e) => {
    if (e) e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      addToast('Amount must be greater than 0', 'error');
      return;
    }
    const dbDescription = `${category}: ${description}`;
    const payload = { description: dbDescription, amount: parseFloat(amount), type, category };

    if (isOfflineDemo) {
      setTransactions(prev => [{ id: Date.now(), description, amount: parseFloat(amount), type, category }, ...prev]);
      setDescription(''); setAmount(''); setCategory('Other'); setIsModalOpen(false);
      addToast('Transaction added (demo session)', 'success');
      return;
    }
    try {
      const response = await fetch(`${API_URL}/api/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: authHeader },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        setDescription(''); setAmount(''); setCategory('Other'); setIsModalOpen(false);
        addToast('Transaction created successfully', 'success');
        fetchTransactions();
      } else addToast('Failed to submit transaction.', 'error');
    } catch {
      addToast('Network error while creating transaction', 'error');
    }
  }, [description, amount, type, category, authHeader, addToast, fetchTransactions, isOfflineDemo]);

  const handleDeleteTransaction = useCallback(async (id) => {
    if (isOfflineDemo) {
      setTransactions(prev => prev.filter(t => t.id !== id));
      addToast('Transaction deleted', 'success');
      return;
    }
    try {
      const response = await fetch(`${API_URL}/api/transactions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: authHeader },
      });
      if (response.ok) {
        setTransactions(prev => prev.filter(t => t.id !== id));
        addToast('Transaction deleted', 'success');
      } else addToast('Failed to delete transaction', 'error');
    } catch {
      addToast('Network error while deleting', 'error');
    }
  }, [authHeader, addToast, isOfflineDemo]);

  const seedMockData = useCallback(async () => {
    const mockData = [
      { type: 'INCOME',  category: 'Salary',        description: 'Monthly Corporate Salary',          amount: 5200.00 },
      { type: 'INCOME',  category: 'Freelance',      description: 'SaaS Design System Project',        amount: 1500.00 },
      { type: 'EXPENSE', category: 'Food',           description: 'Organic Groceries Shopping',        amount: 184.20  },
      { type: 'EXPENSE', category: 'Utilities',      description: 'High-speed Fiber Internet & Electric', amount: 145.00 },
      { type: 'EXPENSE', category: 'Entertainment',  description: 'Netflix & Cinema Tickets',          amount: 48.50   },
      { type: 'EXPENSE', category: 'Investments',    description: 'S&P 500 Index Fund Purchase',       amount: 800.00  },
      { type: 'EXPENSE', category: 'Shopping',       description: 'Mechanical Keyboard & Desk Mat',    amount: 210.00  },
      { type: 'EXPENSE', category: 'Food',           description: 'Fine Dining Weekend',               amount: 125.00  },
      { type: 'EXPENSE', category: 'Shopping',       description: 'Premium Leather Shoes',             amount: 160.00  },
      { type: 'EXPENSE', category: 'Other',          description: 'City Commute Taxi Fare',            amount: 22.00   },
    ];
    setIsLoading(true);
    addToast('Generating mock data...', 'info');
    if (isOfflineDemo) {
      setTransactions(mockData.map((d, i) => ({ id: Date.now() + i, ...d })));
      addToast('Seeded 10 demo transactions', 'success');
      setIsLoading(false);
      return;
    }
    try {
      let count = 0;
      for (const item of mockData) {
        const r = await fetch(`${API_URL}/api/transactions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: authHeader },
          body: JSON.stringify({ description: `${item.category}: ${item.description}`, amount: item.amount, type: item.type, category: item.category }),
        });
        if (r.ok) count++;
      }
      addToast(`Seeded ${count} transactions!`, 'success');
      fetchTransactions();
    } catch {
      setTransactions(mockData.map((d, i) => ({ id: Date.now() + i, ...d })));
      setIsOfflineDemo(true);
      addToast('Backend unreachable. Seeded locally.', 'warning');
    } finally {
      setIsLoading(false);
    }
  }, [authHeader, fetchTransactions, addToast, isOfflineDemo]);

  const exportToCSV = useCallback(() => {
    if (!transactions.length) { addToast('No data to export', 'error'); return; }
    const headers = 'ID,Type,Category,Description,Amount\n';
    const rows = transactions.map(t => `"${t.id}","${t.type}","${t.category}","${t.description.replace(/"/g,'""')}","${t.amount.toFixed(2)}"`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `FinanceTracker_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    addToast('CSV exported successfully', 'success');
  }, [transactions, addToast]);

  const exportToJSON = useCallback(() => {
    if (!transactions.length) { addToast('No data to export', 'error'); return; }
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(transactions, null, 2));
    const a = document.createElement('a'); a.href = dataStr;
    a.download = `FinanceTracker_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    addToast('JSON exported successfully', 'success');
  }, [transactions, addToast]);

  const totalIncome   = useMemo(() => transactions.filter(t => t.type === 'INCOME').reduce((s, t) => s + t.amount, 0),  [transactions]);
  const totalExpenses = useMemo(() => transactions.filter(t => t.type === 'EXPENSE').reduce((s, t) => s + t.amount, 0), [transactions]);
  const netBalance    = useMemo(() => totalIncome - totalExpenses, [totalIncome, totalExpenses]);

  const filteredTransactions = useMemo(() =>
    transactions.filter(t => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = (t.description || '').toLowerCase().includes(q) || (t.category || '').toLowerCase().includes(q);
      const matchesCategory = selectedCategoryFilter === 'All' || t.category === selectedCategoryFilter;
      return matchesSearch && matchesCategory;
    }), [transactions, searchQuery, selectedCategoryFilter]);

  const openModal  = useCallback(() => { setDescription(''); setAmount(''); setType('EXPENSE'); setCategory('Other'); setIsModalOpen(true); }, []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <TransactionContext.Provider value={{
      transactions, searchQuery, setSearchQuery,
      selectedCategoryFilter, setSelectedCategoryFilter,
      isModalOpen, openModal, closeModal,
      description, setDescription, amount, setAmount, type, setType, category, setCategory,
      isLoading, isOfflineDemo,
      totalIncome, totalExpenses, netBalance,
      filteredTransactions, toasts, addToast, removeToast,
      fetchTransactions, handleCreateTransaction, handleDeleteTransaction,
      seedMockData, exportToCSV, exportToJSON,
    }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error('useTransactions must be used within TransactionProvider');
  return ctx;
} 