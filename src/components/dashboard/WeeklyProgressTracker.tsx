import { useEffect, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { WeeklyProgressEntry } from '../../types';

const STORAGE_PREFIX = 'kodework_weekly_tracker_v1_';

function defaultRows(): WeeklyProgressEntry[] {
  return Array.from({ length: 12 }, (_, idx) => {
    const week = idx + 1;
    if (week <= 4) {
      return {
        week,
        attendance: week === 3 ? '4/5' : '5/5',
        lab: 'Completed',
        assignment: week === 4 ? 'Submitted' : 'Graded',
        quiz: week === 1 ? '9/10' : week === 2 ? '8/10' : week === 3 ? '9/10' : '8/10',
        githubReview: 'Reviewed',
        mentorNote:
          week === 1
            ? 'Clean CLI structure; add edge-case tests for empty files.'
            : week === 2
              ? 'Strong SQL CTE usage.'
              : week === 3
                ? 'Annotate skewness check before imputation.'
                : 'Good PR curve comparison.',
      };
    }
    return {
      week,
      attendance: '',
      lab: '',
      assignment: '',
      quiz: '',
      githubReview: '',
      mentorNote: '',
    };
  });
}

export function WeeklyProgressTracker({
  studentId,
  internName,
  cohort = 'KW-AI-2026-B1',
  mentorName = 'Arjun Kulkarni',
  editable = false,
}: {
  studentId: string;
  internName: string;
  cohort?: string;
  mentorName?: string;
  editable?: boolean;
}) {
  const storageKey = `${STORAGE_PREFIX}${studentId}`;
  const [rows, setRows] = useState<WeeklyProgressEntry[]>(defaultRows);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 12) {
          setRows(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }
    setRows(defaultRows());
  }, [storageKey]);

  const updateCell = (week: number, field: keyof WeeklyProgressEntry, value: string) => {
    setRows((prev) => {
      const next = prev.map((r) => (r.week === week ? { ...r, [field]: value } : r));
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetTracker = () => {
    const fresh = defaultRows();
    setRows(fresh);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const exportCsv = () => {
    const header = ['Week', 'Attendance (of 5)', 'Lab', 'Assignment', 'Quiz', 'GitHub or code review', 'Mentor note and next action'];
    const csvLines = [
      [`Intern: ${internName}`, `Cohort: ${cohort}`, `Mentor: ${mentorName}`].map((s) => `"${s}"`).join(','),
      header.map((h) => `"${h}"`).join(','),
      ...rows.map((r) =>
        [String(r.week), r.attendance, r.lab, r.assignment, r.quiz, r.githubReview, r.mentorNote]
          .map((c) => `"${String(c).replace(/"/g, '""')}"`)
          .join(','),
      ),
    ].join('\n');
    const blob = new Blob([csvLines], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kodework_12week_tracker_${internName.toLowerCase().replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Individual 12-Week Progress Tracker
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Intern: <strong className="text-slate-900 dark:text-white">{internName}</strong> · Cohort:{' '}
            <span className="font-mono">{cohort}</span> · Mentor: {mentorName}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {editable && (
            <button
              type="button"
              onClick={resetTracker}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500 dark:text-slate-400">
              <th className="py-2 pr-2 font-medium w-14">Week</th>
              <th className="py-2 px-2 font-medium w-24">Attendance /5</th>
              <th className="py-2 px-2 font-medium w-28">Lab</th>
              <th className="py-2 px-2 font-medium w-28">Assignment</th>
              <th className="py-2 px-2 font-medium w-20">Quiz</th>
              <th className="py-2 px-2 font-medium w-32">GitHub / Review</th>
              <th className="py-2 pl-2 font-medium min-w-[220px]">Mentor note &amp; next action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
            {rows.map((r) => (
              <tr key={r.week}>
                <td className="py-2 pr-2 font-mono font-semibold text-blue-600 dark:text-blue-400">
                  W{r.week}
                </td>
                {(['attendance', 'lab', 'assignment', 'quiz', 'githubReview', 'mentorNote'] as const).map((field) => (
                  <td key={field} className="py-1.5 px-1.5">
                    {editable ? (
                      <input
                        type="text"
                        value={r[field]}
                        onChange={(e) => updateCell(r.week, field, e.target.value)}
                        placeholder="—"
                        className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    ) : (
                      <span className="text-slate-700 dark:text-slate-300">
                        {r[field] || <span className="text-slate-400">—</span>}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
