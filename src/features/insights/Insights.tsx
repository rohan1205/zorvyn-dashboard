import { useMemo } from 'react';
import { useAppStore } from '../../store/appStore';

export function Insights(): JSX.Element {
  const transactions = useAppStore((s) => s.transactions);

  const insights = useMemo(() => {
    const byCat = new Map<string, number>();
    const byMonthIncome = new Map<string, number>();
    const byMonthExpense = new Map<string, number>();

    for (const t of transactions) {
      const month = t.date.slice(0, 7);
      if (t.type === 'expense') {
        byCat.set(t.category, (byCat.get(t.category) ?? 0) + Math.abs(t.amount));
        byMonthExpense.set(month, (byMonthExpense.get(month) ?? 0) + Math.abs(t.amount));
      } else {
        byMonthIncome.set(month, (byMonthIncome.get(month) ?? 0) + t.amount);
      }
    }

    const highestCategory = [...byCat.entries()].sort((a, b) => b[1] - a[1])[0];

    const months = new Set([...byMonthIncome.keys(), ...byMonthExpense.keys()]);
    const monthly = [...months].sort().map((m) => ({
      month: m,
      income: byMonthIncome.get(m) ?? 0,
      expense: byMonthExpense.get(m) ?? 0,
      net: (byMonthIncome.get(m) ?? 0) - (byMonthExpense.get(m) ?? 0),
    }));

    const lastTwo = monthly.slice(-2);
    const comparison =
      lastTwo.length === 2
        ? {
            period: `${lastTwo[0].month} → ${lastTwo[1].month}`,
            netChange: lastTwo[1].net - lastTwo[0].net,
            pct:
              lastTwo[0].net === 0
                ? null
                : ((lastTwo[1].net - lastTwo[0].net) / Math.abs(lastTwo[0].net)) * 100,
          }
        : null;

    return { highestCategory, comparison };
  }, [transactions]);

  const currency = (n: number) =>
    new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="card p-4">
        <div className="text-sm font-semibold text-gray-600 dark:text-gray-300">
          Highest spending category
        </div>
        {insights.highestCategory ? (
          <div className="mt-2 text-lg">
            {insights.highestCategory[0]} •{' '}
            <span className="font-semibold text-rose-600">
              {currency(insights.highestCategory[1])}
            </span>
          </div>
        ) : (
          <div className="mt-2 text-sm text-gray-500">Not enough expense data yet.</div>
        )}
      </div>
      <div className="card p-4">
        <div className="text-sm font-semibold text-gray-600 dark:text-gray-300">
          Monthly comparison (net)
        </div>
        {insights.comparison ? (
          <div className="mt-2 text-lg">
            {insights.comparison.period} •{' '}
            <span
              className={`font-semibold ${
                (insights.comparison.netChange ?? 0) >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {currency(insights.comparison.netChange ?? 0)}
            </span>
            {typeof insights.comparison.pct === 'number' && (
              <span className="ml-2 text-sm text-gray-500">
                ({insights.comparison.pct.toFixed(1)}%)
              </span>
            )}
          </div>
        ) : (
          <div className="mt-2 text-sm text-gray-500">Need at least two months of data.</div>
        )}
      </div>
    </div>
  );
}

