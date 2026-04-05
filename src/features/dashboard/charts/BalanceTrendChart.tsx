import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useMemo } from 'react';
import { useAppStore } from '../../../store/appStore';

export function BalanceTrendChart(): JSX.Element {
  const transactions = useAppStore((s) => s.transactions);

  const data = useMemo(() => {
    // Create cumulative balance over time (by month)
    const byMonth = new Map<string, number>();
    for (const t of transactions) {
      const month = t.date.slice(0, 7);
      const delta = t.type === 'income' ? t.amount : -Math.abs(t.amount);
      byMonth.set(month, (byMonth.get(month) ?? 0) + delta);
    }
    const sorted = [...byMonth.entries()].sort(([a], [b]) => (a < b ? -1 : 1));
    let running = 0;
    return sorted.map(([month, delta]) => {
      running += delta;
      return { month, balance: Math.round(running * 100) / 100 };
    });
  }, [transactions]);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip />
          <Line type="monotone" dataKey="balance" stroke="#8b5cf6" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

