import { useMemo, useState } from 'react';
import { Bookmark, ExternalLink, Search } from 'lucide-react';
import { LEARNING_RESOURCES } from '../../data/resources';
import { useApp } from '../../context/AppContext';

const CATEGORIES = [
  'All',
  'Bookmarked',
  'Python',
  'SQL',
  'Data Science',
  'Machine Learning',
  'Deep Learning',
  'Computer Vision',
  'NLP',
  'Generative AI',
  'Agentic AI',
  'MLOps',
] as const;

export function ResourcesView() {
  const { state, toggleBookmarkResource } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LEARNING_RESOURCES.filter((res) => {
      if (category === 'Bookmarked') {
        if (!state.bookmarkedResourceIds.includes(res.id)) return false;
      } else if (category !== 'All' && res.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q) ||
        res.category.toLowerCase().includes(q) ||
        res.type.toLowerCase().includes(q)
      );
    });
  }, [category, search, state.bookmarkedResourceIds]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-8">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Verified Official Documentation & Tutorials
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Learning Resource Library
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Search, filter by domain, and bookmark primary references for fast lookup during labs.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter documentation, libraries..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              category === cat
                ? 'bg-blue-600 text-white'
                : 'bg-slate-200/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
            {cat === 'Bookmarked' ? ` (${state.bookmarkedResourceIds.length})` : ''}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
          No resources match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((res) => {
            const bookmarked = state.bookmarkedResourceIds.includes(res.id);
            return (
              <div
                key={res.id}
                className="flex flex-col p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {res.category} · {res.type}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleBookmarkResource(res.id)}
                    className={`p-1 rounded transition-colors ${
                      bookmarked
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                    }`}
                    aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark resource'}
                  >
                    <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <h2 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {res.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 flex-1">
                  {res.description}
                </p>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Open Reference</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
