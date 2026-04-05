## Zoryn Finance Dashboard

Modern, startup-grade finance dashboard built with React + TypeScript, Tailwind, Zustand, Recharts, and React Hook Form. Designed for clarity, speed, and a delightful UX (Stripe/Linear-inspired).

### Features
- Dashboard overview: balance, income, expenses
- Charts: balance trend (line), spending by category (pie)
- Transactions: searchable, filterable, sortable table
- Role-based UI: Viewer (read-only) / Admin (add, edit)
- Insights: highest spending category, monthly net comparison
- Dark mode toggle (persisted)
- State persistence (localStorage)
- Export transactions to CSV
- Responsive layout, empty states, and subtle transitions

### Tech Stack
- React (Vite) + TypeScript (strict)
- Tailwind CSS
- Zustand (state + persistence)
- Recharts (data visualization)
- React Hook Form (forms)

### Folder Structure
```
src/
  components/        # Reusable UI (RoleSwitcher, ThemeToggle, Modal, ...)
  features/
    dashboard/       # Summary cards + charts
    transactions/    # Table + filters + forms
    insights/        # Derived analytics
  store/             # Zustand app store
  data/              # Mock data
  layouts/           # App layout
  utils/             # CSV export
```

### Architecture Decisions
- Single global store with selectors to avoid prop drilling
- Strongly typed transactions and filters
- Minimal dependencies; no router required (tabbed layout)
- Tailwind utility classes + small component classes for consistency
- LocalStorage persistence via Zustand middleware

### Running Locally
```bash
npm install
npm run dev
```

### Roadmap / Enhancements
- Loading skeletons and micro-animations
- Pagination/virtualization for large transaction lists
- Import CSV
- Real auth and backend integration

