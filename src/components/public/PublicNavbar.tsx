import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../ui/BrandLogo';

const NAV_LINKS = [
  { label: 'Program', path: '/internship' },
  { label: 'Curriculum', path: '/curriculum' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Projects', path: '/projects' },
  { label: 'Sign In', path: '/login' },
];

export function PublicNavbar() {
  const { route, navigate, state, session } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) =>
    path === '/' ? route === '/' : route === path || route.startsWith(`${path}/`);

  const handleLink = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  const primaryLabel = session ? 'Dashboard' : 'Apply Now';
  const primaryTarget = session
    ? session.user.role === 'admin'
      ? '/admin'
      : session.user.role === 'mentor'
        ? '/mentor'
        : '/dashboard'
    : '/apply';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#060A14]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark only */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md whitespace-nowrap shrink-0"
          aria-label="Go to homepage"
        >
          <BrandLogo name={state.branding.academyName} />
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => handleLink(link.path)}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isActive(link.path)
                  ? 'border-blue-500 text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleLink(primaryTarget)}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {primaryLabel}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060A14] px-5 py-4 space-y-1">
          {[
            { label: 'Home', path: '/' },
            { label: 'Program', path: '/internship' },
            { label: 'Curriculum', path: '/curriculum' },
            { label: 'Certifications', path: '/certifications' },
            { label: 'Viva & Prep Hub', path: '/prep' },
            { label: 'Projects', path: '/projects' },
            { label: 'Roadmap', path: '/roadmap' },
            { label: 'Resources', path: '/resources' },
            { label: 'Verify Certificate', path: '/verify-certificate' },
            { label: 'About & Contact', path: '/about' },
            { label: 'Sign In', path: '/login' },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => handleLink(item.path)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLink(primaryTarget)}
            className="mt-3 w-full py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
          >
            {primaryLabel}
          </button>
        </div>
      )}
    </header>
  );
}
