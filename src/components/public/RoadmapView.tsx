import { useState } from 'react';
import { ChevronDown, CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { ROADMAP_WEEKS } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export function RoadmapView() {
  const { navigate, getCompletedLessonsFor, toggleLessonComplete, session } = useApp();
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1);

  const studentId = session?.user.role === 'student' ? session.user.id : 'u-student-1';
  const completedLessons = new Set(getCompletedLessonsFor(studentId));
  const totalHours = ROADMAP_WEEKS.reduce((s, w) => s + w.estimatedHours, 0);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      <div className="pb-8 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Interactive Schedule · 4 hours/day · Monday to Friday
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            12-Week Learning Roadmap
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Expand any week to view objectives, daily schedule, practical exercises, and check off completed lessons.
          </p>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <p className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
            {totalHours} Hours
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Verified curriculum sum</p>
        </div>
      </div>

      <div className="space-y-3">
        {ROADMAP_WEEKS.map((w) => {
          const isOpen = expandedWeek === w.week;
          const totalWeekLessons = w.lessonIds.length;
          const doneWeekLessons = w.lessonIds.filter((id) => completedLessons.has(id)).length;
          const statusText =
            totalWeekLessons === 0
              ? 'Project Phase'
              : doneWeekLessons === totalWeekLessons
                ? 'Completed'
                : doneWeekLessons > 0
                  ? `${doneWeekLessons}/${totalWeekLessons} lessons`
                  : 'Not started';

          return (
            <div
              key={w.week}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedWeek(isOpen ? null : w.week)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400 w-16 shrink-0 tabular-nums">
                    Week {w.week}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white truncate">
                      {w.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {w.estimatedHours} hrs · {statusText}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3">
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
                        Learning Objectives
                      </h3>
                      <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                        {w.objectives.map((o) => (
                          <li key={o}>— {o}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
                        Expected Outcome & Deliverable
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {w.expectedOutcome}
                      </p>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        Assignment: <span className="text-slate-800 dark:text-slate-200 font-medium">{w.assignment}</span>
                      </p>
                    </div>
                  </div>

                  {/* Daily Schedule Table */}
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                          <th className="py-2 px-3 text-left text-xs font-medium text-slate-500">Day</th>
                          <th className="py-2 px-3 text-left text-xs font-medium text-slate-500">Focus</th>
                          <th className="py-2 px-3 text-left text-xs font-medium text-slate-500">Mode</th>
                          <th className="py-2 px-3 text-right text-xs font-medium text-slate-500">Hours</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                        {w.dailySchedule.map((d) => (
                          <tr key={d.day}>
                            <td className="py-2 px-3 font-medium text-slate-900 dark:text-slate-200 whitespace-nowrap">{d.day}</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{d.focus}</td>
                            <td className="py-2 px-3 text-xs text-slate-500 dark:text-slate-400">{d.mode}</td>
                            <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">{d.hours}h</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Interactive Lesson Checklist */}
                  {w.lessonIds.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
                        Track Week {w.week} Lessons
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {w.lessonIds.map((lid, idx) => {
                          const done = completedLessons.has(lid);
                          return (
                            <button
                              key={lid}
                              type="button"
                              onClick={() => toggleLessonComplete(lid, studentId)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                                done
                                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-500/50'
                              }`}
                            >
                              {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                              <span>Lesson {idx + 1}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800/70">
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
                      Viva check: {w.assessmentPrompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(`/curriculum/${w.moduleSlug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Open Module</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
