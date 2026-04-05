import { SummaryCards } from './SummaryCards';
import { BalanceTrendChart } from './charts/BalanceTrendChart';
import { CategoryBreakdownChart } from './charts/CategoryBreakdownChart';

export function Dashboard(): JSX.Element {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="card card-hover p-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
            Balance trend
          </h3>
          <BalanceTrendChart />
        </div>
        <div className="card card-hover p-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
            Spending by category
          </h3>
          <CategoryBreakdownChart />
        </div>
      </div>
    </div>
  );
}

