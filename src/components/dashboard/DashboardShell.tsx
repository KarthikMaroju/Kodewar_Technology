import { useState } from 'react';
import {
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  X,
  Play,
  LucideIcon,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../ui/BrandLogo';
import { UserRole } from '../../types';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  route: string;
}

interface DashboardShellProps {
  roleLabel: string;
  navItems: SidebarNavItem[];
  activeRoute: string;
  breadcrumb: string;
  children: React.ReactNode;
}

export function DashboardShell({
  roleLabel,
  navItems,
  activeRoute,
  breadcrumb,
  children,
}: DashboardShellProps) {
  const {
    state,
    session,
    navigate,
    logout,
    theme,
    toggleTheme,
    setSearchOpen,
    setDemoTourOpen,
    demoLogin,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (route: string) => {
    setDrawerOpen(false);
    navigate(route);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80">
        <button type="button" onClick={() => handleNav('/')} className="focus:outline-none">
          <BrandLogo name={state.branding.organization + ' AI'} compact />
        </button>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800/70">
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {roleLabel}{session?.isDemo ? ' · Demo Mode' : ''}
        </p>
        <p className="text-sm font-medium text-slate-900 dark:text-white truncate mt-0.5">
          {session?.user.fullName}
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5" aria-label={`${roleLabel} sidebar`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeRoute === item.route;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Safe Demo Mode role switcher */}
      {session?.isDemo && (
        <div className="px-3 py-3 border-t border-slate-200 dark:border-slate-800/70 space-y-2">
          <p className="px-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Switch Demo Role
          </p>
          <div className="grid grid-cols-3 gap-1">
            {(['student', 'mentor', 'admin'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => demoLogin(r)}
                className={`py-1.5 text-[11px] font-medium rounded-md capitalize transition-colors ${
                  session.user.role === r
                    ? 'bg-blue-600/15 text-blue-600 dark:text-blue-400'
                    : 'bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-3 border-t border-slate-200 dark:border-slate-800/70">
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#060A14]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#090F1B] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-white dark:bg-[#090F1B] border-r border-slate-200 dark:border-slate-800 h-full">
            {sidebarContent}
          </div>
          <div
            className="flex-1 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="h-16 sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-[#060A14]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
              {breadcrumb}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              aria-label="Search platform"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>
            <button
              type="button"
              onClick={() => setDemoTourOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Demo Guide</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
