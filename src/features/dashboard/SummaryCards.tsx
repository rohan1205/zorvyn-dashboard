import { useMemo } from 'react';
import { useAppStore } from '../../store/appStore';

export function SummaryCards(): JSX.Element {
  const transactions = useAppStore((s) => s.transactions);

  const { balance, income, expenses } = useMemo(() => {
    const incomeSum = transactions
      .filter((t) => t.type === 'income')
      .reduce((a, b) => a + b.amount, 0);
    const expenseSum = transactions
      .filter((t) => t.type === 'expense')
      .reduce((a, b) => a + Math.abs(b.amount), 0);
    return { balance: incomeSum - expenseSum, income: incomeSum, expenses: expenseSum };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <MetricCard title="Balance" value={balance} />
      <MetricCard title="Income" value={income} />
      <MetricCard title="Expenses" value={-expenses} />
    </div>
  );
}

function MetricCard(props: { title: string; value: number }): JSX.Element {
  const formatter = new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
  });
  const positive = props.value >= 0;
  return (
    <div className="card card-hover p-4">
      <div className="text-sm text-gray-500 dark:text-gray-400">{props.title}</div>
      <div className={`mt-1 text-2xl font-semibold ${positive ? 'text-emerald-600' : 'text-rose-600'}`}>
        {formatter.format(props.value)}
      </div>
    </div>
  );
}

