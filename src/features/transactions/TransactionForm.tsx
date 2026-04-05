import { useForm } from 'react-hook-form';
import { allCategories } from '../../data/mockData';
import type { Transaction } from '../../store/appStore';

export interface TransactionFormValues {
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  note?: string;
}

interface TransactionFormProps {
  initial?: TransactionFormValues;
  onSubmit: (values: TransactionFormValues) => void;
}

export function TransactionForm(props: TransactionFormProps): JSX.Element {
  const { register, handleSubmit, formState } = useForm<TransactionFormValues>({
    defaultValues: props.initial ?? {
      date: new Date().toISOString().slice(0, 10),
      amount: 0,
      category: allCategories[0],
      type: 'expense',
      note: '',
    },
    mode: 'onChange',
  });

  return (
    <form
      className="space-y-3"
      onSubmit={handleSubmit((v) => {
        v.amount = Number(v.amount);
        props.onSubmit(v);
      })}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-gray-600 dark:text-gray-300">Date</label>
          <input type="date" className="input" {...register('date', { required: true })} />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-600 dark:text-gray-300">Amount</label>
          <input type="number" step="0.01" className="input" {...register('amount', { required: true })} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-gray-600 dark:text-gray-300">Category</label>
          <select className="input" {...register('category', { required: true })}>
            {allCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-600 dark:text-gray-300">Type</label>
          <select className="input" {...register('type', { required: true })}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm text-gray-600 dark:text-gray-300">Note</label>
        <input className="input" placeholder="Optional note" {...register('note')} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="submit" className="btn-primary px-4 py-2" disabled={!formState.isValid}>
          Save
        </button>
      </div>
    </form>
  );
}

