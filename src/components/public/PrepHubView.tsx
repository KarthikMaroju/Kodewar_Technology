import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Circle,
  Download,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  DIAGNOSTIC_CHECK_QUESTIONS,
  TECHNICAL_INTERVIEW_QUESTIONS,
  WEEKLY_ASSESSMENT_QUESTIONS,
} from '../../data/officialCurriculum';

const PREP_NOTES_KEY = 'kodework_interview_prep_notes_v1';

export function PrepHubView() {
  const [activeTab, setActiveTab] = useState<'interview' | 'weekly' | 'diagnostic'>('interview');
  const [expandedTip, setExpandedTip] = useState<number | null>(1);
  const [weekFilter, setWeekFilter] = useState<number | 'All'>('All');
  const [readyIds, setReadyIds] = useState<number[]>([]);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [aiFeedback, setAiFeedback] = useState<Record<number, { loading: boolean; text: string; error?: boolean }>>({});

  // Diagnostic quiz state
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});
  const [diagSubmitted, setDiagSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PREP_NOTES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.readyIds)) setReadyIds(parsed.readyIds);
        if (parsed.notes && typeof parsed.notes === 'object') setNotes(parsed.notes);
      }
    } catch {
      // ignore storage parse error
    }
  }, []);

  const persistPrep = (nextReady: number[], nextNotes: Record<number, string>) => {
    setReadyIds(nextReady);
    setNotes(nextNotes);
    try {
      localStorage.setItem(PREP_NOTES_KEY, JSON.stringify({ readyIds: nextReady, notes: nextNotes }));
    } catch {
      // ignore quota error
    }
  };

  const toggleReady = (id: number) => {
    const next = readyIds.includes(id) ? readyIds.filter((x) => x !== id) : [...readyIds, id];
    persistPrep(next, notes);
  };

  const requestFeedback = async (id: number, question: string) => {
    const draft = (notes[id] || '').trim();
    if (!draft) {
      setAiFeedback((prev) => ({
        ...prev,
        [id]: { loading: false, text: 'Write your draft answer in the notes field first to request feedback.', error: true },
      }));
      return;
    }
    setAiFeedback((prev) => ({ ...prev, [id]: { loading: true, text: '' } }));
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Evaluate this AI engineering internship interview answer concisely (strengths and 1 gap to sharpen).\nQuestion: ${question}\nCandidate draft: ${draft}`,
          mode: 'explain',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiFeedback((prev) => ({
          ...prev,
          [id]: {
            loading: false,
            text: data.error || 'Server AI assistant is not configured (set GEMINI_API_KEY in Secrets).',
            error: true,
          },
        }));
        return;
      }
      setAiFeedback((prev) => ({
        ...prev,
        [id]: { loading: false, text: data.reply || 'Feedback received.' },
      }));
    } catch {
      setAiFeedback((prev) => ({
        ...prev,
        [id]: { loading: false, text: 'Unable to reach server AI endpoint.', error: true },
      }));
    }
  };

  const exportNotesCsv = () => {
    const rows = [
      ['Question #', 'Topic', 'Question', 'Ready', 'My Answer Draft'],
      ...TECHNICAL_INTERVIEW_QUESTIONS.map((q) => [
        String(q.id),
        q.topic,
        q.question,
        readyIds.includes(q.id) ? 'Yes' : 'No',
        (notes[q.id] || '').replace(/\n/g, ' '),
      ]),
    ];
    const csv = rows.map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kodework_interview_prep.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const diagScore = DIAGNOSTIC_CHECK_QUESTIONS.filter((q) => diagAnswers[q.id] === q.correctIndex).length;
  const visibleWeeks = WEEKLY_ASSESSMENT_QUESTIONS.filter((w) => weekFilter === 'All' || w.week === weekFilter);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Sections 4, 14 & 15 · Readiness & Viva Preparation
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Interview & Weekly Assessment Hub
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Practice the 10 technical viva questions, review all 36 weekly assessment prompts across Weeks 1–12, and test your readiness with a quick pre-joining diagnostic check.
          </p>
        </div>
        <button
          type="button"
          onClick={exportNotesCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap self-start md:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Prep Notes (CSV)</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'interview', label: `Interview Practice (${readyIds.length}/10 Ready)` },
          { id: 'weekly', label: 'Weekly Questions (36)' },
          { id: 'diagnostic', label: 'Pre-Joining Diagnostic' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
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

      {activeTab === 'interview' && (
        <div className="space-y-4">
          {TECHNICAL_INTERVIEW_QUESTIONS.map((item) => {
            const isReady = readyIds.includes(item.id);
            const tipOpen = expandedTip === item.id;
            const fb = aiFeedback[item.id];
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleReady(item.id)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0"
                  >
                    {isReady ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                        Q{item.id} · {item.topic}
                      </p>
                      <h2 className="mt-1 font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                        {item.question}
                      </h2>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedTip(tipOpen ? null : item.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shrink-0"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Prep tip</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${tipOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {tipOpen && (
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#090F1B] border border-slate-200 dark:border-slate-800 rounded-lg p-3.5">
                    {item.prepTip}
                  </p>
                )}

                <div className="space-y-2">
                  <textarea
                    rows={2}
                    value={notes[item.id] || ''}
                    onChange={(e) => persistPrep(readyIds, { ...notes, [item.id]: e.target.value })}
                    placeholder="Draft your spoken answer here (saved locally in your browser)..."
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {isReady ? 'Marked ready for final viva' : 'Click the circle to mark ready'}
                    </span>
                    <button
                      type="button"
                      onClick={() => requestFeedback(item.id, item.question)}
                      disabled={fb?.loading}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{fb?.loading ? 'Reviewing...' : 'Check with AI Assistant'}</span>
                    </button>
                  </div>
                  {fb && !fb.loading && (
                    <div
                      className={`text-xs leading-relaxed rounded-lg p-3 border ${
                        fb.error
                          ? 'border-amber-500/30 bg-amber-500/5 text-amber-800 dark:text-amber-300'
                          : 'border-emerald-500/30 bg-emerald-500/5 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {fb.text}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'weekly' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setWeekFilter('All')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md ${
                weekFilter === 'All'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              All 12 Weeks
            </button>
            {WEEKLY_ASSESSMENT_QUESTIONS.map((w) => (
              <button
                key={w.week}
                type="button"
                onClick={() => setWeekFilter(w.week)}
                className={`px-2.5 py-1.5 text-xs font-mono rounded-md ${
                  weekFilter === w.week
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                W{w.week}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleWeeks.map((row) => (
              <div
                key={row.week}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-3"
              >
                <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  Week {row.week} Assessment Prompts
                </p>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                  {row.questions.map((q) => (
                    <li key={q} className="flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'diagnostic' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Pre-Joining Readiness Check (Sample)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Admission uses a 45-minute aptitude & Python diagnostic plus a short interview. Try 5 sample warm-up questions below.
              </p>
            </div>
            {diagSubmitted && (
              <button
                type="button"
                onClick={() => {
                  setDiagAnswers({});
                  setDiagSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake</span>
              </button>
            )}
          </div>

          <div className="space-y-6">
            {DIAGNOSTIC_CHECK_QUESTIONS.map((q, idx) => (
              <div key={q.id} className="space-y-3">
                <p className="text-sm font-medium text-slate-900 dark:text-white whitespace-pre-line">
                  {idx + 1}. {q.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = diagAnswers[q.id] === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50';
                    if (diagSubmitted) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
                      else if (selected && !isCorrect) cls = 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300';
                    } else if (selected) {
                      cls = 'border-blue-500 bg-blue-500/10 text-blue-700 dark:text-blue-300';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={diagSubmitted}
                        onClick={() => setDiagAnswers((p) => ({ ...p, [q.id]: optIdx }))}
                        className={`text-left px-4 py-2.5 rounded-lg border text-xs font-medium transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {diagSubmitted && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Explanation: {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            {diagSubmitted ? (
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Score: <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">{diagScore}/5</span> —{' '}
                {diagScore >= 4
                  ? 'Strong Python & quantitative readiness for Week 1.'
                  : 'Review Python references, dicts, and SQL HAVING before joining.'}
              </p>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Answered {Object.keys(diagAnswers).length} of {DIAGNOSTIC_CHECK_QUESTIONS.length} questions
              </p>
            )}
            {!diagSubmitted && (
              <button
                type="button"
                onClick={() => setDiagSubmitted(true)}
                className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
              >
                Check Readiness Score
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
