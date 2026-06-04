import { createContext, useContext, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { useTransactions } from './TransactionContext'; // 1. Import transaction context

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090';
const AdvisorContext = createContext(null);

export function AdvisorProvider({ children }) {
  const { authHeader } = useAuth();
  
  // 2. Pull down financial data to feed into the AI
  const { transactions, totalIncome, totalExpenses, netBalance } = useTransactions();
  
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I now have full visibility into your accounts. Ask me about your spending habits, budget breakdowns, or balance adjustments!' }
  ]);
  const [isSending, setIsSending] = useState(false);
  const [advisorError, setAdvisorError] = useState('');

  const sendMessage = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setIsSending(true);
    setAdvisorError('');

    // 3. Format transaction details neatly for the backend JSON payload
    const dataContext = transactions.map(t => ({
      description: t.description,
      amount: t.amount,
      type: t.type,       // 'INCOME' or 'EXPENSE'
      category: t.category
    }));

    try {
      const response = await fetch(`${API_URL}/api/advisor/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': authHeader,
        },
        // 4. Send both the message AND the financial summaries together
        body: JSON.stringify({ 
          message: userMessage,
          netBalance: netBalance,
          totalIncome: totalIncome,
          totalExpenses: totalExpenses,
          transactions: dataContext 
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, { sender: 'ai', text: data.response }]);
      } else {
        setAdvisorError('The financial advisor is having trouble responding right now.');
      }
    } catch (err) {
      setAdvisorError('Could not reach the AI server. Check if your backend is active.');
    } finally {
      setIsSending(false);
    }
  }, [authHeader, transactions, netBalance, totalIncome, totalExpenses]); // Add dependencies

  const clearChat = useCallback(() => {
    setMessages([
      { sender: 'ai', text: 'Chat history cleared. How can I assist you with your budget data next?' }
    ]);
  }, []);

  return (
    <AdvisorContext.Provider value={{ messages, isSending, advisorError, sendMessage, clearChat }}>
      {children}
    </AdvisorContext.Provider>
  );
}

export function useAdvisor() {
  return useContext(AdvisorContext);
}