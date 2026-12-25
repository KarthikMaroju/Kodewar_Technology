import { useMemo, useState } from 'react';
import { BookOpen, Briefcase, ClipboardList, FileText, Search, X, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CURRICULUM_MODULES } from '../../data/curriculum';
import { INDUSTRY_PROJECTS } from '../../data/projects';
import { LEARNING_RESOURCES } from '../../data/resources';
import {
  CERTIFICATE_TYPES,
  SIXTY_DAY_SCHEDULE,
  TECHNICAL_INTERVIEW_QUESTIONS,
} from '../../data/officialCurriculum';

type SearchCategory = 'All' | 'Modules' | 'Lessons' | 'Projects' | 'Certifications' | 'Schedule' | 'Prep' | 'Resources' | 'Assignments';

interface SearchEntry {
  id: string;
  category: Exclude<SearchCategory, 'All'>;
  title: string;
  subtitle: string;
  target: string;
}

export function GlobalSearch() {
  const { searchOpen, setSearchOpen, navigate, state } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchCategory>('All');

  const index = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    CURRICULUM_MODULES.forEach((m) => {
      entries.push({
        id: `m-${m.id}`,
        category: 'Modules',
        title: `Module ${m.number}: ${m.title}`,
        subtitle: `${m.durationHours} hours · ${m.difficulty}`,
        target: `/curriculum/${m.slug}`,
      });
      m.lessons.forEach((l) => {
        entries.push({
          id: `l-${l.id}`,
          category: 'Lessons',
          title: l.title,
          subtitle: `${m.shortTitle} · ${l.durationHours}h ${l.type}`,
          target: `/curriculum/${m.slug}`,
        });
      });
    });
    INDUSTRY_PROJECTS.forEach((p) => {
      entries.push({
        id: `p-${p.id}`,
        category: 'Projects',
        title: p.title,
        subtitle: `${p.category} · ${p.difficulty}`,
        target: `/projects/${p.slug}`,
      });
    });
    LEARNING_RESOURCES.forEach((r) => {
      entries.push({
        id: `r-${r.id}`,
        category: 'Resources',
        title: r.title,
        subtitle: `${r.category} · ${r.type}`,
        target: '/resources',
      });
    });
    CERTIFICATE_TYPES.forEach((c) => {
      entries.push({
        id: `c-${c.id}`,
        category: 'Certifications',
        title: c.name,
        subtitle: `${c.group} · ${c.awardedWhen}`,
        target: '/certifications',
      });
    });
    TECHNICAL_INTERVIEW_QUESTIONS.forEach((q) => {
      entries.push({
        id: `iq-${q.id}`,
        category: 'Prep',
        title: q.question,
        subtitle: `Interview Practice Q${q.id} · ${q.topic}`,
        target: '/prep',
      });
    });
    SIXTY_DAY_SCHEDULE.forEach((d) => {
      entries.push({
        id: `day-${d.day}`,
        category: 'Schedule',
        title: `Day ${d.day}: ${d.focus}`,
        subtitle: `Week ${d.week} · ${d.hoursLabel}`,
        target: '/curriculum',
      });
    });
    state.assignments.forEach((a) => {
      entries.push({
        id: `a-${a.id}`,
        category: 'Assignments',
        title: a.title,
        subtitle: `${a.moduleTitle} · Due ${a.dueDate}`,
        target: '/dashboard/assignments',
      });
    });
    return entries;
  }, [state.assignments]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index
      .filter((item) => category === 'All' || item.category === category)
      .filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q),
      )
      .slice(0, 14);
  }, [category, index, query]);

  if (!searchOpen) return null;

  const iconFor = (cat: SearchEntry['category']) => {
    switch (cat) {
      case 'Modules':
      case 'Lessons':
        return BookOpen;
      case 'Projects':
        return Briefcase;
      case 'Assignments':
        return ClipboardList;
      default:
        return FileText;
    }
  };

  const categories: SearchCategory[] = ['All', 'Modules', 'Lessons', 'Projects', 'Certifications', 'Schedule', 'Prep', 'Resources', 'Assignments'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-slate-950/65 backdrop-blur-sm"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Global platform search"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0C1322] shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4.5 h-4.5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, lessons, AI projects, resources, or assignments..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 px-4 py-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching entries found for "{query}".
            </div>
          ) : (
            results.map((item) => {
              const Icon = iconFor(item.category);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigate(item.target);
                    setSearchOpen(false);
                  }}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <Icon className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {item.category} · {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })
          )}
        </div>
        <div className="flex items-center justify-between px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
          <span>Press Escape to close</span>
          <span className="font-mono">Ctrl / Cmd + K</span>
        </div>
      </div>
    </div>
  );
}
