import { useAppStore } from '../store/appStore';

export function RoleSwitcher(): JSX.Element {
  const role = useAppStore((s) => s.role);
  const setRole = useAppStore((s) => s.setRole);

  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-1 dark:border-gray-800 dark:bg-gray-900">
      <button
        className={`btn px-3 py-1.5 ${role === 'viewer' ? 'bg-gray-200 dark:bg-gray-800' : ''}`}
        onClick={() => setRole('viewer')}
      >
        Viewer
      </button>
      <button
        className={`btn px-3 py-1.5 ${role === 'admin' ? 'bg-purple-600 text-white dark:bg-purple-500' : ''}`}
        onClick={() => setRole('admin')}
      >
        Admin
      </button>
    </div>
  );
}

