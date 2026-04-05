import { useEffect, useState } from 'react';
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './features/dashboard/Dashboard';
import { Transactions } from './features/transactions/Transactions';
import { Insights } from './features/insights/Insights';
import { useAppStore } from './store/appStore';
import { mockTransactions } from './data/mockData';

type TabKey = 'dashboard' | 'transactions' | 'insights';

export function App(): JSX.Element {
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const setTransactions = useAppStore((s) => s.setTransactions);

  useEffect(() => {
    // Seed initial data
    setTransactions(mockTransactions);
  }, [setTransactions]);

  return (
    <AppLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'transactions' && <Transactions />}
      {activeTab === 'insights' && <Insights />}
    </AppLayout>
  );
}

