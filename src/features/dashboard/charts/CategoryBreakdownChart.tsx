import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { useMemo } from 'react';
import { useAppStore } from '../../../store/appStore';

const COLORS = ['#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981', '#3b82f6'];

export function CategoryBreakdownChart(): JSX.Element {
  const transactions = useAppStore((s) => s.transactions);

  const data = useMemo(() => {
    const byCat = new Map<string, number>();
    for (const t of transactions) {
      if (t.type === 'expense') {
        byCat.set(t.category, (byCat.get(t.category) ?? 0) + Math.abs(t.amount));
      }
    }
    const arr = [...byCat.entries()].map(([name, value]) => ({ name, value }));
    arr.sort((a, b) => b.value - a.value);
    return arr;
  }, [transactions]);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
            {data.map((_, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

