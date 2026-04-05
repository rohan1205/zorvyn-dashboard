import { useMemo, useState } from 'react';
import { useAppStore } from '../../store/appStore';
import { allCategories } from '../../data/mockData';
import { Modal } from '../../components/Modal';
import { TransactionForm, type TransactionFormValues } from './TransactionForm';
import { exportToCsv } from '../../utils/csv';

export function Transactions(): JSX.Element {
  const { role, transactions, filters, setFilters, addTransaction, updateTransaction } = useAppStore((s) => ({
    role: s.role,
    transactions: s.transactions,
    filters: s.filters,
    setFilters: s.setFilters,
    addTransaction: s.addTransaction,
    updateTransaction: s.updateTransaction,
  }));
  const [query, setQuery] = useState(filters.search);
  const [addOpen, setAddOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (t) =>
          t.category.toLowerCase().includes(q) ||
          (t.note?.toLowerCase().includes(q) ?? false)
      );
    }
    if (filters.type !== 'all') {
      list = list.filter((t) => t.type === filters.type);
    }
    if (filters.category !== 'all') {
      list = list.filter((t) => t.category === filters.category);
    }
    list.sort((a, b) => {
      const dir = filters.sortDir === 'asc' ? 1 : -1;
      if (filters.sortBy === 'date') return (a.date < b.date ? -1 : 1) * dir;
      return (a.amount - b.amount) * dir;
    });
    return list;
  }, [transactions, filters]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
          <input
            className="input"
            placeholder="Search notes or categories…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && setFilters({ search: query })}
          />
          <select
            className="input sm:w-48"
            value={filters.type}
            onChange={(e) => setFilters({ type: e.target.value as any })}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            className="input sm:w-48"
            value={filters.category}
            onChange={(e) => setFilters({ category: e.target.value as any })}
          >
            <option value="all">All categories</option>
            {allCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="input sm:w-44"
            value={filters.sortBy}
            onChange={(e) => setFilters({ sortBy: e.target.value as any })}
          >
            <option value="date">Sort by date</option>
            <option value="amount">Sort by amount</option>
          </select>
          <select
            className="input sm:w-36"
            value={filters.sortDir}
            onChange={(e) => setFilters({ sortDir: e.target.value as any })}
          >
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
          {role === 'admin' && (
            <button className="btn-primary px-4 py-2" onClick={() => setAddOpen(true)}>
              Add transaction
            </button>
          )}
          <button
            className="btn btn-secondary px-4 py-2"
            onClick={() =>
              exportToCsv(
                'transactions.csv',
                filtered.map((t) => ({
                  id: t.id,
                  date: t.date,
                  amount: t.type === 'expense' ? -Math.abs(t.amount) : Math.abs(t.amount),
                  category: t.category,
                  type: t.type,
                  note: t.note ?? '',
                }))
              )
            }
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <Th>Date</Th>
              <Th>Amount</Th>
              <Th>Category</Th>
              <Th>Type</Th>
              <Th>Note</Th>
              {role === 'admin' && <Th>Actions</Th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {filtered.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50/60 dark:hover:bg-gray-900/40">
                <Td>{new Date(t.date).toLocaleDateString()}</Td>
                <Td>
                  <span className={t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}>
                    {new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(
                      t.amount * (t.type === 'expense' ? -1 : 1)
                    )}
                  </span>
                </Td>
                <Td>{t.category}</Td>
                <Td>
                  <span className="badge">{t.type}</span>
                </Td>
                <Td>{t.note ?? '-'}</Td>
                {role === 'admin' && (
                  <Td>
                    <button className="btn btn-secondary px-3 py-1" onClick={() => setEditId(t.id)}>
                      Edit
                    </button>
                  </Td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-gray-500 dark:text-gray-400">
            No transactions match your filters.
          </div>
        )}
      </div>
      <Modal open={addOpen} title="Add transaction" onClose={() => setAddOpen(false)}>
        <TransactionForm
          onSubmit={(v: TransactionFormValues) => {
            addTransaction({
              id: crypto.randomUUID(),
              date: v.date,
              amount: v.type === 'expense' ? Math.abs(v.amount) : Math.abs(v.amount),
              category: v.category,
              type: v.type,
              note: v.note,
            });
            setAddOpen(false);
          }}
        />
      </Modal>
      <Modal open={editId !== null} title="Edit transaction" onClose={() => setEditId(null)}>
        {editId && (() => {
          const t = transactions.find((x) => x.id === editId);
          if (!t) return null;
          const initial = {
            date: t.date,
            amount: Math.abs(t.amount),
            category: t.category,
            type: t.type,
            note: t.note,
          } as const;
          return (
            <TransactionForm
              initial={initial}
              onSubmit={(v: TransactionFormValues) => {
                updateTransaction(editId, {
                  date: v.date,
                  amount: v.type === 'expense' ? Math.abs(v.amount) : Math.abs(v.amount),
                  category: v.category,
                  type: v.type,
                  note: v.note,
                });
                setEditId(null);
              }}
            />
          );
        })()}
      </Modal>
    </div>
  );
}

function Th(props: { children: React.ReactNode }): JSX.Element {
  return (
    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
      {props.children}
    </th>
  );
}
function Td(props: { children: React.ReactNode }): JSX.Element {
  return <td className="px-4 py-3 text-sm">{props.children}</td>;
}

