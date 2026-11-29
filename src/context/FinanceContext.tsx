import React, { createContext, useContext, useState, useMemo } from 'react';
import { CategoryItem, Transaction, UserProfile } from '../types';

const INITIAL_CATEGORIES: CategoryItem[] = [
  { id: 'food', name: 'Food', icon: '🍴', isPrimary: true },
  { id: 'transport', name: 'Transport', icon: '🚌' },
  { id: 'medicine', name: 'Medicine', icon: '💊' },
  { id: 'groceries', name: 'Groceries', icon: '🛍️' },
  { id: 'rent', name: 'Rent', icon: '🔑' },
  { id: 'gifts', name: 'Gifts', icon: '🎁' },
  { id: 'savings', name: 'Savings', icon: '💰' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎟️' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', title: 'Salary', category: 'Income', subCategory: 'Monthly', amount: 4000, type: 'income', time: '18:27', date: 'April 30', month: 'April', day: 30 },
  { id: '2', title: 'Groceries', category: 'Groceries', subCategory: 'Pantry', amount: 100, type: 'expense', time: '17:00', date: 'April 24', month: 'April', day: 24 },
  { id: '3', title: 'Rent', category: 'Rent', subCategory: 'Rent', amount: 674.4, type: 'expense', time: '8:30', date: 'April 15', month: 'April', day: 15 },
  { id: '4', title: 'Transport', category: 'Transport', subCategory: 'Fuel', amount: 4.13, type: 'expense', time: '9:30', date: 'April 08', month: 'April', day: 8 },
  { id: '5', title: 'Dinner', category: 'Food', subCategory: 'Dinner', amount: 26, type: 'expense', time: '18:27', date: 'April 30', month: 'April', day: 30 },
  { id: '6', title: 'Delivery Pizza', category: 'Food', subCategory: 'Delivery', amount: 18.35, type: 'expense', time: '15:00', date: 'April 24', month: 'April', day: 24 },
  { id: '7', title: 'Lunch', category: 'Food', subCategory: 'Lunch', amount: 15.4, type: 'expense', time: '12:30', date: 'April 15', month: 'April', day: 15 },
  { id: '8', title: 'Brunch', category: 'Food', subCategory: 'Brunch', amount: 12.13, type: 'expense', time: '9:30', date: 'April 08', month: 'April', day: 8 },
  { id: '9', title: 'Others', category: 'Income', subCategory: 'Payments', amount: 120, type: 'income', time: '17:00', date: 'April 24', month: 'April', day: 24 },
  { id: '10', title: 'Others', category: 'Groceries', subCategory: 'Groceries', amount: 300, type: 'expense', time: '17:00', date: 'April 24', month: 'April', day: 24 },
  { id: '11', title: 'Food', category: 'Food', subCategory: 'Dinner', amount: 70.4, type: 'expense', time: '19:30', date: 'March 31', month: 'March', day: 31 },
  { id: '12', title: 'Salary', category: 'Income', subCategory: 'Monthly', amount: 4000, type: 'income', time: '18:39', date: 'March 31', month: 'March', day: 31 },
  { id: '13', title: 'Rent', category: 'Rent', subCategory: 'Rent', amount: 674.4, type: 'expense', time: '18:39', date: 'March 31', month: 'March', day: 31 },
  { id: '14', title: 'Others', category: 'Income', subCategory: 'Upwork', amount: 340, type: 'income', time: '9:30', date: 'March 12', month: 'March', day: 12 },
  { id: '15', title: 'Others', category: 'Income', subCategory: 'Upwork', amount: 340, type: 'income', time: '9:30', date: 'February 12', month: 'February', day: 12 },
  { id: '16', title: 'Perfume', category: 'Gifts', subCategory: 'Gifts', amount: 30, type: 'expense', time: '10:27', date: 'April 28', month: 'April', day: 28 },
  { id: '17', title: 'Make-Up', category: 'Gifts', subCategory: 'Gifts', amount: 60.35, type: 'expense', time: '16:28', date: 'April 15', month: 'April', day: 15 },
];

const INITIAL_PROFILE: UserProfile = {
  name: 'John Smith',
  id: '25030024',
  phone: '+44 555 5555 55',
  email: 'example@example.com',
  pushNotifications: true,
  darkTheme: false,
};

type FinanceContextType = {
  transactions: Transaction[];
  categories: CategoryItem[];
  profile: UserProfile;
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  addCategory: (name: string) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
};

const FinanceContext = createContext<FinanceContextType | null>(null);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);

  const { totalIncome, totalExpense, totalBalance } = useMemo(() => {
    const inc = transactions
      .filter((t) => t.type === 'income' && t.month === 'April')
      .reduce((sum, t) => sum + t.amount, 0);
    const exp = transactions
      .filter((t) => t.type === 'expense' && t.month === 'April')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalIncome: inc,
      totalExpense: exp,
      totalBalance: 7783 + (inc - 4120) - (exp - 1187.4),
    };
  }, [transactions]);

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => [{ ...tx, id: String(Date.now()) }, ...prev]);
  };

  const addCategory = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setCategories((prev) => [
      ...prev,
      { id: clean.toLowerCase() + Date.now(), name: clean, icon: '📁' },
    ]);
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        categories,
        profile,
        totalBalance,
        totalIncome,
        totalExpense,
        addTransaction,
        addCategory,
        updateProfile,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider');
  return ctx;
}