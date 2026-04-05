import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Role = 'admin' | 'viewer';

export interface Transaction {
  id: string;
  date: string; // ISO
  amount: number; // positive for income, negative for expense
  category: string;
  type: 'income' | 'expense';
  note?: string;
}

export interface FiltersState {
  search: string;
  category: string | 'all';
  type: 'all' | 'income' | 'expense';
  sortBy: 'date' | 'amount';
  sortDir: 'asc' | 'desc';
}

interface AppState {
  role: Role;
  setRole: (r: Role) => void;

  transactions: Transaction[];
  setTransactions: (tx: Transaction[]) => void;
  addTransaction: (tx: Transaction) => void;
  updateTransaction: (id: string, partial: Partial<Transaction>) => void;

  filters: FiltersState;
  setFilters: (partial: Partial<FiltersState>) => void;
  resetFilters: () => void;
}

const defaultFilters: FiltersState = {
  search: '',
  category: 'all',
  type: 'all',
  sortBy: 'date',
  sortDir: 'desc',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      role: 'viewer',
      setRole: (role) => set({ role }),

      transactions: [],
      setTransactions: (tx) => set({ transactions: tx }),
      addTransaction: (tx) =>
        set((s) => ({ transactions: [tx, ...s.transactions] })),
      updateTransaction: (id, partial) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...partial } : t
          ),
        })),

      filters: defaultFilters,
      setFilters: (partial) =>
        set((s) => ({ filters: { ...s.filters, ...partial } })),
      resetFilters: () => set({ filters: defaultFilters }),
    }),
    {
      name: 'zoryn-app-store',
      partialize: (state) => ({
        role: state.role,
        transactions: state.transactions,
        filters: state.filters,
      }),
    }
  )
);

