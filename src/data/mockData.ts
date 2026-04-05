import type { Transaction } from '../store/appStore';

export const mockTransactions: Transaction[] = [
  { id: 't1', date: '2026-01-05', amount: 4200, category: 'Salary', type: 'income', note: 'Monthly salary' },
  { id: 't2', date: '2026-01-08', amount: 120, category: 'Groceries', type: 'expense', note: 'Whole Foods' },
  { id: 't3', date: '2026-01-12', amount: 60, category: 'Transport', type: 'expense', note: 'Metro card' },
  { id: 't4', date: '2026-02-05', amount: 4200, category: 'Salary', type: 'income' },
  { id: 't5', date: '2026-02-10', amount: 150, category: 'Dining', type: 'expense' },
  { id: 't6', date: '2026-02-15', amount: 900, category: 'Rent', type: 'expense' },
  { id: 't7', date: '2026-03-05', amount: 4200, category: 'Salary', type: 'income' },
  { id: 't8', date: '2026-03-08', amount: 200, category: 'Groceries', type: 'expense' },
  { id: 't9', date: '2026-03-12', amount: 80, category: 'Transport', type: 'expense' },
  { id: 't10', date: '2026-03-18', amount: 65, category: 'Entertainment', type: 'expense' },
  { id: 't11', date: '2026-04-05', amount: 4300, category: 'Salary', type: 'income' },
  { id: 't12', date: '2026-04-07', amount: 980, category: 'Rent', type: 'expense' },
  { id: 't13', date: '2026-04-11', amount: 180, category: 'Groceries', type: 'expense' },
  { id: 't14', date: '2026-04-14', amount: 120, category: 'Dining', type: 'expense' },
];

export const allCategories = [
  'Salary',
  'Groceries',
  'Transport',
  'Dining',
  'Rent',
  'Entertainment',
] as const;

