import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Transaction } from '../types';

const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const categories = {
    income: ['Salary', 'Freelance', 'Investments', 'Other'],
    expense: ['Housing', 'Food', 'Transportation', 'Utilities', 'Entertainment', 'Shopping', 'Healthcare']
  };

  const now = new Date();
  
  for (let i = 0; i < 50; i++) {
    const isExpense = Math.random() > 0.3;
    const type = isExpense ? 'expense' : 'income';
    const categoryList = categories[type];
    const category = categoryList[Math.floor(Math.random() * categoryList.length)];
    
    // Generate dates within the last 6 months
    const date = new Date(now.getTime() - Math.random() * 180 * 24 * 60 * 60 * 1000);
    
    transactions.push({
      id: Math.random().toString(36).substring(2, 9),
      title: `${category} ${isExpense ? 'Payment' : 'Income'}`,
      amount: isExpense ? Math.floor(Math.random() * 200) + 10 : Math.floor(Math.random() * 3000) + 500,
      category,
      date: date.toISOString(),
      type,
    });
  }
  
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      transactions: generateMockTransactions(),
      theme: 'light',
      currency: 'USD',

      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      
      addTransaction: (transaction) => set((state) => ({
        transactions: [
          { ...transaction, id: Math.random().toString(36).substring(2, 9) },
          ...state.transactions
        ]
      })),
      
      updateTransaction: (id, updatedFields) => set((state) => ({
        transactions: state.transactions.map(t => 
          t.id === id ? { ...t, ...updatedFields } : t
        )
      })),
      
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),
      
      setTheme: (theme) => set({ theme }),
      setCurrency: (currency) => set({ currency }),
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
