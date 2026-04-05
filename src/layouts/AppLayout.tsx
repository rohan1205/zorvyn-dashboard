import type { ReactNode } from 'react';
import { RoleSwitcher } from '../components/RoleSwitcher';
import { ThemeToggle } from '../components/ThemeToggle';

type TabKey = 'dashboard' | 'transactions' | 'insights';

interface AppLayoutProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  children: ReactNode;
}

const tabs: { key: TabKey; label: string }[] = [
  { key: 'dashboard', label: 'Overview' },
  { key: 'transactions', label: 'Transactions' },
  { key: 'insights', label: 'Insights' },
];

export function AppLayout(props: AppLayoutProps): JSX.Element {
  const { activeTab, onTabChange, children } = props;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 shadow-sm" />
            <span className="text-lg font-semibold tracking-tight">Zoryn Finance</span>
          </div>
          <nav className="flex items-center gap-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                className={`btn btn-secondary ${activeTab === t.key ? 'ring-2 ring-purple-300 dark:ring-purple-700' : ''}`}
                onClick={() => onTabChange(t.key)}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <RoleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}

