import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  FileText,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CURRICULUM_MODULES, FINAL_PROJECT_PHASE_HOURS, TOTAL_PROGRAM_HOURS } from '../../data/curriculum';
import {
  CODE_OF_CONDUCT_TEXT,
  ELIGIBILITY_POINTS,
  HARDWARE_AND_LICENSING,
  IMPROVEMENT_ROADMAP,
  MENTOR_RESPONSIBILITIES,
  MODULE_OFFICIAL_SPECS,
  OFFICIAL_CURRICULUM_CREDIT,
  OFFICIAL_CURRICULUM_PDF_URL,
  OFFICIAL_HOURS_BREAKDOWN,
  OFFICIAL_PROJECT_RUBRIC,
  OFFICIAL_TOTAL_HOURS,
  OFFICIAL_TOTAL_PRACTICAL,
  OFFICIAL_TOTAL_THEORY,
  OFFICIAL_TWELVE_WEEK_PLAN,
  PROGRAM_GATES,
  PROGRAM_OBJECTIVES,
  RESPONSIBLE_AI_GUIDELINES,
  SIXTY_DAY_SCHEDULE,
  STUDENT_RESPONSIBILITIES,
  WEEK_12_OUTCOMES,
} from '../../data/officialCurriculum';
import { useApp } from '../../context/AppContext';
import { CodeBlock } from '../ui/CodeBlock';

type CatalogTab = 'modules' | 'schedule60' | 'weekplan' | 'handbook';

const DAY_CHECK_KEY = 'kodework_60day_progress_v1';

export function CurriculumView({ moduleSlug }: { moduleSlug?: string }) {
  const { navigate, getCompletedLessonsFor, toggleLessonComplete, toggleModuleComplete, session } = useApp();
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [activeTab, setActiveTab] = useState<CatalogTab>('modules');
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [daySearch, setDaySearch] = useState('');
  const [dayTagFilter, setDayTagFilter] = useState('All');
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DAY_CHECK_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompletedDays(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleDay = (day: number) => {
    setCompletedDays((prev) => {
      const next = prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day];
      try {
        localStorage.setItem(DAY_CHECK_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const studentId = session?.user.role === 'student' ? session.user.id : 'u-student-1';
  const completedLessons = new Set(getCompletedLessonsFor(studentId));

  const filteredDays = useMemo(() => {
    const q = daySearch.trim().toLowerCase();
    return SIXTY_DAY_SCHEDULE.filter((row) => {
      const matchesTag = dayTagFilter === 'All' || row.tags.includes(dayTagFilter);
      const matchesSearch =
        !q ||
        row.focus.toLowerCase().includes(q) ||
        row.hoursLabel.toLowerCase().includes(q) ||
        `day ${row.day}`.includes(q);
      return matchesTag && matchesSearch;
    });
  }, [daySearch, dayTagFilter]);

  // Detail page when slug is provided
  if (moduleSlug) {
    const idx = CURRICULUM_MODULES.findIndex((m) => m.slug === moduleSlug);
    const mod = CURRICULUM_MODULES[idx >= 0 ? idx : 0];
    const officialSpec = MODULE_OFFICIAL_SPECS.find((s) => s.code === `M${mod.number}`);
    const hoursRow = OFFICIAL_HOURS_BREAKDOWN.find((h) => h.code === `M${mod.number}`);
    const prevMod = idx > 0 ? CURRICULUM_MODULES[idx - 1] : null;
    const nextMod = idx < CURRICULUM_MODULES.length - 1 ? CURRICULUM_MODULES[idx + 1] : null;
    const doneCount = mod.lessons.filter((l) => completedLessons.has(l.id)).length;
    const pct = Math.round((doneCount / mod.lessons.length) * 100);

    return (
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/curriculum')}
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All 9 Modules</span>
          </button>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Module {mod.number} of 9 · {mod.durationHours} Hours
            {hoursRow ? ` (${hoursRow.theory}T / ${hoursRow.practical}P)` : ''} · {mod.difficulty}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {mod.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {mod.overview}
            </p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              <strong className="font-medium text-slate-900 dark:text-slate-200">Prerequisites:</strong>{' '}
              {mod.prerequisites}
            </p>
            {officialSpec && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
                  <p className="font-semibold text-slate-900 dark:text-white mb-1">Core Toolchain</p>
                  <p>{officialSpec.tools}</p>
                </div>
                <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
                  <p className="font-semibold text-slate-900 dark:text-white mb-1">Official Graded Deliverable</p>
                  <p>{officialSpec.assignment}</p>
                </div>
              </div>
            )}
          </div>
          <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-300">Module Progress</span>
                <span className="font-mono tabular-nums font-semibold text-blue-600 dark:text-blue-400">{pct}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {doneCount} of {mod.lessons.length} lessons completed
              </p>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => toggleModuleComplete(mod.id, studentId)}
                className={`w-full py-2.5 text-xs font-semibold rounded-lg transition-colors ${
                  pct === 100
                    ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'bg-blue-600 hover:bg-blue-500 text-white'
                }`}
              >
                {pct === 100 ? 'Completed — Reopen Module' : 'Mark Module as Completed'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard/quizzes')}
                className="w-full py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Take Module Quiz (10 Questions)
              </button>
            </div>
          </div>
        </div>

        {/* Lessons checklist */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Lesson Plan
          </h2>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] divide-y divide-slate-100 dark:divide-slate-800/80">
            {mod.lessons.map((lesson) => {
              const checked = completedLessons.has(lesson.id);
              return (
                <div key={lesson.id} className="p-4 flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleLessonComplete(lesson.id, studentId)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0"
                  >
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className={`text-sm font-medium ${checked ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-slate-100'}`}>
                        {lesson.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {lesson.summary}
                      </p>
                    </div>
                  </button>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {lesson.durationHours}h · {lesson.type}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Code Example */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Practical Code Walkthrough
          </h2>
          <CodeBlock
            title={mod.codeExample.title}
            language={mod.codeExample.language}
            code={mod.codeExample.code}
            caption={mod.codeExample.caption}
          />
        </section>

        {/* Topics, Objectives, Assignments & Outcome */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-3">
              Topics Covered
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-700 dark:text-slate-300">
              {mod.topics.map((t) => (
                <li key={t} className="pb-1.5 border-b border-slate-100 dark:border-slate-800/70">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-3">
                Learning Objectives
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {mod.objectives.map((o) => (
                  <li key={o}>— {o}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-3">
                Practical Assignments
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {mod.practicalAssignments.map((a) => (
                  <li key={a}>— {a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Outcome & Verified Docs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Expected Learning Outcome</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {officialSpec ? officialSpec.outcome : mod.learningOutcome}
            </p>
            {officialSpec && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Assessment mode: {officialSpec.assessment} · Use cases: {officialSpec.useCases}
              </p>
            )}
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Official Documentation</h3>
            <div className="space-y-2">
              {mod.docs.map((d) => (
                <a
                  key={d.url}
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>{d.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          {prevMod ? (
            <button
              type="button"
              onClick={() => navigate(`/curriculum/${prevMod.slug}`)}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Module {prevMod.number}: {prevMod.shortTitle}</span>
            </button>
          ) : (
            <span />
          )}
          {nextMod && (
            <button
              type="button"
              onClick={() => navigate(`/curriculum/${nextMod.slug}`)}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <span>Module {nextMod.number}: {nextMod.shortTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Catalog view
  const filtered = CURRICULUM_MODULES.filter(
    (m) => difficultyFilter === 'All' || m.difficulty === difficultyFilter,
  );
  const tagOptions = ['All', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'P1', 'P2', 'P3', 'Final'];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      {/* Header + Official PDF action */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            12 Weeks · 60 Days · {TOTAL_PROGRAM_HOURS} Hours ({OFFICIAL_TOTAL_THEORY}h Theory / {OFFICIAL_TOTAL_PRACTICAL}h Practical)
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            AI Engineering Curriculum
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Nine core technical modules (192 hours), three industry projects (42 hours), and final demonstrations & viva (6 hours). {OFFICIAL_CURRICULUM_CREDIT}.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowPdfViewer((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            <span>{showPdfViewer ? 'Hide Official PDF' : 'View Official PDF (18 pp)'}</span>
          </button>
          <a
            href={OFFICIAL_CURRICULUM_PDF_URL}
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Collapsible Embedded Official PDF */}
      {showPdfViewer && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-900 dark:text-white">
              Industry-Ready AI Engineering Internship: Curriculum (18 pages)
            </span>
            <a
              href={OFFICIAL_CURRICULUM_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>Open in new tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <iframe
            src={OFFICIAL_CURRICULUM_PDF_URL}
            title="Kodework AI Engineering Internship Curriculum PDF"
            className="w-full h-[640px] bg-slate-100"
          />
        </div>
      )}

      {/* Primary Section Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'modules', label: '9 Core Modules' },
            { id: 'schedule60', label: `60-Day Schedule (${completedDays.length}/60)` },
            { id: 'weekplan', label: '12-Week Interleaved Plan' },
            { id: 'handbook', label: 'Program Handbook & Policies' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as CatalogTab)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => navigate('/certifications')}
            className="font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
          >
            Certifications (12) →
          </button>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <button
            type="button"
            onClick={() => navigate('/prep')}
            className="font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
          >
            Viva & Quiz Prep →
          </button>
        </div>
      </div>

      {/* TAB 1: MODULES + HOURS CHART */}
      {activeTab === 'modules' && (
        <div className="space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Module Catalog
            </h2>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/70">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficultyFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    difficultyFilter === lvl
                      ? 'bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((mod) => {
              const done = mod.lessons.filter((l) => completedLessons.has(l.id)).length;
              const pct = Math.round((done / mod.lessons.length) * 100);
              const hoursRow = OFFICIAL_HOURS_BREAKDOWN.find((h) => h.code === `M${mod.number}`);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => navigate(`/curriculum/${mod.slug}`)}
                  className="group flex flex-col text-left p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] hover:border-blue-500/50 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono">Module {mod.number}</span>
                    <span className="font-mono tabular-nums">
                      {mod.durationHours}h
                      {hoursRow ? ` (${hoursRow.theory}T/${hoursRow.practical}P)` : ''} · {mod.difficulty}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                    {mod.overview}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                      <span>{mod.lessons.length} lessons · {mod.practicalAssignments.length} labs</span>
                      <span className="font-mono tabular-nums">{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Theory vs Practical Stacked Bar Chart */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Hours Breakdown: Theory (30%) vs Practical (70%)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Exact allocation from Section 6 of the official curriculum PDF totaling {OFFICIAL_TOTAL_HOURS} hours.
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {OFFICIAL_TOTAL_THEORY}h Theory · {OFFICIAL_TOTAL_PRACTICAL}h Practical
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={OFFICIAL_HOURS_BREAKDOWN} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="code" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0C1322',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="theory" name="Theory (hrs)" stackId="a" fill="#6366f1" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="practical" name="Practical (hrs)" stackId="a" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Final Project Phase card */}
          <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                Projects P1 (14h) · P2 (12h) · P3 (16h) · Final Viva (6h) — {FINAL_PROJECT_PHASE_HOURS} Hours
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                Three Capstone Projects & Viva
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Every project passes four gates: design approved, core pipeline working, tests passing, and demo & documentation accepted.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Explore AI Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: 60-DAY SCHEDULE */}
      {activeTab === 'schedule60' && (
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={daySearch}
                onChange={(e) => setDaySearch(e.target.value)}
                placeholder="Search day, topic, or module..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tagOptions.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setDayTagFilter(tag)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md ${
                    dayTagFilter === tag
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B] text-left text-xs text-slate-600 dark:text-slate-400">
                  <th className="py-3 px-4 font-medium w-16">Done</th>
                  <th className="py-3 px-4 font-medium w-20">Day</th>
                  <th className="py-3 px-4 font-medium w-20">Week</th>
                  <th className="py-3 px-4 font-medium">Focus and Lab (4 hours/day)</th>
                  <th className="py-3 px-4 font-medium text-right w-32">Allocation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {filteredDays.map((row) => {
                  const checked = completedDays.includes(row.day);
                  return (
                    <tr
                      key={row.day}
                      className={checked ? 'bg-emerald-500/[0.03]' : 'hover:bg-slate-50 dark:hover:bg-slate-800/30'}
                    >
                      <td className="py-2.5 px-4">
                        <button
                          type="button"
                          onClick={() => toggleDay(row.day)}
                          aria-label={`Mark day ${row.day} complete`}
                        >
                          {checked ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-xs text-slate-600 dark:text-slate-400">
                        Day {row.day}
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                        W{row.week}
                      </td>
                      <td className={`py-2.5 px-4 ${checked ? 'line-through text-slate-500' : 'text-slate-900 dark:text-slate-100'}`}>
                        {row.focus}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono text-xs text-blue-600 dark:text-blue-400 whitespace-nowrap">
                        {row.hoursLabel}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredDays.length} of 60 training days. Checkmarks save locally in your browser.
          </p>
        </div>
      )}

      {/* TAB 3: 12-WEEK INTERLEAVED PLAN */}
      {activeTab === 'weekplan' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B] text-left text-xs text-slate-600 dark:text-slate-400">
                  <th className="py-3 px-4 font-medium w-24">Week</th>
                  <th className="py-3 px-4 font-medium">Content (Hours)</th>
                  <th className="py-3 px-4 font-medium">Weekly Deliverable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {OFFICIAL_TWELVE_WEEK_PLAN.map((row) => (
                  <tr key={row.week} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-mono font-semibold text-blue-600 dark:text-blue-400">
                      Week {row.week}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-700 dark:text-slate-300">
                      {row.content}
                    </td>
                    <td className="py-3 px-4 text-slate-900 dark:text-slate-100">
                      {row.deliverable}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/roadmap')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>Open detailed module roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: HANDBOOK & POLICIES */}
      {activeTab === 'handbook' && (
        <div className="space-y-8">
          {/* Objectives & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Program Objectives
              </h2>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {PROGRAM_OBJECTIVES.map((o) => <li key={o}>— {o}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Week-12 Learning Outcomes
              </h2>
              <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
                {WEEK_12_OUTCOMES.map((o) => <li key={o}>{o}</li>)}
              </ol>
            </div>
          </div>

          {/* Eligibility & Hardware/Licensing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Eligibility & Selection Process
              </h2>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {ELIGIBILITY_POINTS.map((p) => <li key={p}>— {p}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Hardware & Software Licensing
                </h2>
              </div>
              <dl className="space-y-3 text-sm">
                {HARDWARE_AND_LICENSING.map((item) => (
                  <div key={item.label}>
                    <dt className="font-medium text-slate-900 dark:text-white">{item.label}</dt>
                    <dd className="text-slate-600 dark:text-slate-400 text-xs mt-0.5 leading-relaxed">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 4-Gate Project Rubric */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Project Gates & Scaled Rubric
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Project implementation accounts for 25 marks (Project 1 = 8, Project 2 = 7, Project 3 = 10).
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROGRAM_GATES.map((g) => (
                <div key={g.gate} className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                  <p className="text-xs font-mono text-blue-600 dark:text-blue-400">Gate {g.gate}</p>
                  <p className="font-medium text-sm text-slate-900 dark:text-white mt-1">{g.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{g.detail}</p>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-4 font-medium">Criterion</th>
                    <th className="py-2 px-3 font-medium">Weight</th>
                    <th className="py-2 px-3 font-medium">Excellent</th>
                    <th className="py-2 px-3 font-medium">Acceptable</th>
                    <th className="py-2 pl-3 font-medium">Insufficient</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-slate-700 dark:text-slate-300">
                  {OFFICIAL_PROJECT_RUBRIC.map((r) => (
                    <tr key={r.criterion}>
                      <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">{r.criterion}</td>
                      <td className="py-2.5 px-3 font-mono">{r.weight}</td>
                      <td className="py-2.5 px-3">{r.excellent}</td>
                      <td className="py-2.5 px-3">{r.acceptable}</td>
                      <td className="py-2.5 pl-3">{r.insufficient}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Responsibilities, Code of Conduct & Responsible AI */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-2.5">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">Mentor Responsibilities</h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {MENTOR_RESPONSIBILITIES.map((r) => <li key={r}>— {r}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-2.5">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">Student Responsibilities</h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {STUDENT_RESPONSIBILITIES.map((r) => <li key={r}>— {r}</li>)}
              </ul>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-white mb-1">Code of Conduct</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{CODE_OF_CONDUCT_TEXT}</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-2.5">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">Responsible AI Guidelines</h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {RESPONSIBLE_AI_GUIDELINES.map((g) => <li key={g}>— {g}</li>)}
              </ul>
            </div>
          </div>

          {/* Final Demo Format & Improvement Roadmap */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-2">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Final Demonstration Format
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Each intern submits repositories 48 hours before Day 60. The panel consists of one technical mentor, one engineer, and one HR or management member. Each intern demonstrates one project chosen by the panel, then answers viva questions. With 20 interns, the 6 final hours allow about 15 minutes each across Days 59 and 60 covering the problem, a live run, one failure case, metrics, and next steps.
              </p>
            </div>
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-3 overflow-x-auto">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Program Improvement Roadmap
              </h3>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-3 font-medium">When</th>
                    <th className="py-2 px-3 font-medium">Action</th>
                    <th className="py-2 pl-3 font-medium">Measure</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-slate-700 dark:text-slate-300">
                  {IMPROVEMENT_ROADMAP.map((r) => (
                    <tr key={r.when}>
                      <td className="py-2 pr-3 font-medium text-slate-900 dark:text-white whitespace-nowrap">{r.when}</td>
                      <td className="py-2 px-3">{r.action}</td>
                      <td className="py-2 pl-3">{r.measure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
