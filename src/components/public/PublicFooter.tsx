import { Moon, Search, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../ui/BrandLogo';

export function PublicFooter() {
  const { navigate, state, theme, toggleTheme, setSearchOpen, setDemoTourOpen } = useApp();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#050811]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <button type="button" onClick={() => navigate('/')} className="focus:outline-none">
              <BrandLogo name={state.branding.academyName} />
            </button>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {state.branding.tagline} A structured {state.branding.programDuration},{' '}
              {state.branding.totalHours}-hour AI Engineering internship platform by{' '}
              {state.branding.organization}, {state.branding.location}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800/60 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800/60 transition-colors"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => setDemoTourOpen(true)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 transition-colors"
              >
                Start Demo Tour
              </button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Program</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><button type="button" onClick={() => navigate('/internship')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Internship Overview</button></li>
              <li><button type="button" onClick={() => navigate('/curriculum')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Curriculum &amp; PDF</button></li>
              <li><button type="button" onClick={() => navigate('/roadmap')} className="hover:text-slate-900 dark:hover:text-white transition-colors">12-Week Roadmap</button></li>
              <li><button type="button" onClick={() => navigate('/projects')} className="hover:text-slate-900 dark:hover:text-white transition-colors">AI Project Lab</button></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><button type="button" onClick={() => navigate('/certifications')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Certifications</button></li>
              <li><button type="button" onClick={() => navigate('/prep')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Viva &amp; Prep Hub</button></li>
              <li><button type="button" onClick={() => navigate('/resources')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Resource Library</button></li>
              <li><button type="button" onClick={() => navigate('/verify-certificate')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Verify Certificate</button></li>
              <li><button type="button" onClick={() => navigate('/apply')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Apply Now</button></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Organization</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><button type="button" onClick={() => navigate('/about')} className="hover:text-slate-900 dark:hover:text-white transition-colors">About {state.branding.organization}</button></li>
              <li><button type="button" onClick={() => navigate('/contact')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact</button></li>
              <li>{state.branding.contactEmail}</li>
              <li>{state.branding.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>
            © 2026 {state.branding.organization}. {state.branding.academyName}. Demonstration cohort records are labeled as Demo Mode.
          </span>
          <span>No fabricated statistics, placement guarantees, or testimonials.</span>
        </div>
      </div>
    </footer>
  );
}
