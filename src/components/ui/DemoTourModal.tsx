import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Play, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

interface TourStep {
  number: number;
  title: string;
  description: string;
  route: string;
  roleRequired?: UserRole;
  highlight: string;
}

const TOUR_STEPS: TourStep[] = [
  { number: 1, title: 'Corporate Landing Page', description: 'Positioning, hero architecture visual, and verified 12-week / 240-hour program overview.', route: '/', highlight: 'No fabricated statistics or fake testimonials' },
  { number: 2, title: 'Internship Program Structure', description: 'Methodology (70% practical / 30% theory), technology stack, and 100-mark evaluation rubric.', route: '/internship', highlight: 'Visakhapatnam cohort model' },
  { number: 3, title: 'Nine-Module AI Curriculum', description: 'Explore detailed module syllabi, Python code examples, copy buttons, and official docs.', route: '/curriculum/machine-learning-engineering', highlight: 'Exact 240-hour total allocation' },
  { number: 4, title: 'Interactive 12-Week Roadmap', description: 'Expand weekly plans with Mon–Fri 4h/day schedules and track lesson completion live.', route: '/roadmap', highlight: 'State persists across sessions' },
  { number: 5, title: 'Three Industry AI Projects', description: 'Resume Screening NLP, Inventory Computer Vision, and Enterprise Agentic RAG with interactive demos.', route: '/projects/ai-resume-screening-system', highlight: 'Includes fairness & safety guardrails' },
  { number: 6, title: 'Student Dashboard', description: 'Circular progress, weekly Recharts analytics, deadlines, attendance %, and tasks.', route: '/dashboard', roleRequired: 'student', highlight: 'Calculated dynamically from live records' },
  { number: 7, title: 'AI Learning Assistant', description: 'Server-side Gemini API integration (gemini-helium) with curriculum context and explicit key status.', route: '/dashboard/assistant', roleRequired: 'student', highlight: 'Zero client-side API key exposure' },
  { number: 8, title: 'Assignments & Timed Quizzes', description: 'Submit GitHub repos and take 10-question module assessments with post-submit explanations.', route: '/dashboard/quizzes', roleRequired: 'student', highlight: 'Answers stay hidden until submitted' },
  { number: 9, title: 'Mentor Evaluation Portal', description: 'Grade submissions, mark attendance (P/A/L), and score the 100-mark rubric sheet.', route: '/mentor', roleRequired: 'mentor', highlight: 'Automatic Distinction/Excellent grading' },
  { number: 10, title: 'Administrator Control Panel', description: 'Review applicants, manage batches, configure company branding, and audit changes.', route: '/admin', roleRequired: 'admin', highlight: 'Includes live Prisma relational blueprint' },
  { number: 11, title: 'Certificate Verification', description: 'Public lookup validating approved and official sample certificate IDs with printable export.', route: '/verify-certificate', highlight: 'Try ID: KW-AI-2027-SAMPLE-001 or KWAI-2026-DEMO-001' },
  { number: 12, title: 'Internship Application Portal', description: 'Validated online application form generating unique reference IDs tracked in Admin.', route: '/apply', highlight: 'End-to-end applicant pipeline' },
];

export function DemoTourModal() {
  const { demoTourOpen, setDemoTourOpen, navigate, demoLogin, session } = useApp();
  const [stepIdx, setStepIdx] = useState(0);
  const [loading, setLoading] = useState(false);

  if (!demoTourOpen) return null;

  const current = TOUR_STEPS[stepIdx];

  const handleOpenStep = async (step: TourStep) => {
    setLoading(true);
    try {
      if (step.roleRequired && session?.user.role !== step.roleRequired) {
        await demoLogin(step.roleRequired, step.route);
      } else {
        navigate(step.route);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Guided Demo Tour"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0C1322] shadow-2xl overflow-hidden animate-fade-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
              Guided 5-Minute Walkthrough · Demo Mode
            </p>
            <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              Step {current.number} of {TOUR_STEPS.length}: {current.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDemoTourOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Close demo guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {current.description}
          </p>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B] px-4 py-3 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-600 dark:text-slate-400">
              Key point: <strong className="text-slate-900 dark:text-slate-200 font-medium">{current.highlight}</strong>
            </span>
            {current.roleRequired && (
              <span className="text-xs text-blue-600 dark:text-blue-400 font-medium whitespace-nowrap">
                Switches to {current.roleRequired}
              </span>
            )}
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
            {TOUR_STEPS.map((s, idx) => (
              <button
                key={s.number}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`h-8 rounded-md text-xs font-mono tabular-nums transition-colors ${
                  idx === stepIdx
                    ? 'bg-blue-600 text-white'
                    : idx < stepIdx
                      ? 'bg-blue-500/20 text-blue-600 dark:text-blue-300'
                      : 'bg-slate-100 dark:bg-slate-800/70 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
                aria-label={`Jump to step ${s.number}`}
              >
                {s.number}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={stepIdx === TOUR_STEPS.length - 1}
              onClick={() => setStepIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={async () => {
                await handleOpenStep(current);
                setDemoTourOpen(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              {loading ? <Check className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>Open This View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
