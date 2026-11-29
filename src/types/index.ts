export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  category: string;
  subCategory: string;
  amount: number;
  type: TransactionType;
  time: string;
  date: string;
  month: string;
  day: number;
  note?: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  isPrimary?: boolean;
}

export interface UserProfile {
  name: string;
  id: string;
  phone: string;
  email: string;
  pushNotifications: boolean;
  darkTheme: boolean;
}

export type Period = 'Daily' | 'Weekly' | 'Monthly' | 'Year';