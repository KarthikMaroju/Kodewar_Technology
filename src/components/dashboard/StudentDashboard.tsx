import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  GraduationCap,
  LayoutDashboard,
  Loader2,
  Map,
  Printer,
  Send,
  Settings,
  Trash2,
  TrendingUp,
  User,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  LineChart,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { CURRICULUM_MODULES } from '../../data/curriculum';
import { INDUSTRY_PROJECTS } from '../../data/projects';
import { QUIZ_BANK } from '../../data/quizzes';
import { DashboardShell, SidebarNavItem } from './DashboardShell';
import { WeeklyProgressTracker } from './WeeklyProgressTracker';
import { QuizDefinition } from '../../types';

const STUDENT_NAV: SidebarNavItem[] = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, route: '/dashboard' },
  { id: 'curriculum', label: 'Curriculum', icon: BookOpen, route: '/dashboard/curriculum' },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Map, route: '/roadmap' },
  { id: 'projects', label: 'AI Projects', icon: Briefcase, route: '/dashboard/projects' },
  { id: 'assignments', label: 'Assignments', icon: ClipboardList, route: '/dashboard/assignments' },
  { id: 'quizzes', label: 'Quizzes', icon: GraduationCap, route: '/dashboard/quizzes' },
  { id: 'prep', label: 'Viva & Prep Hub', icon: CheckCircle2, route: '/prep' },
  { id: 'assistant', label: 'AI Assistant', icon: Bot, route: '/dashboard/assistant' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, route: '/dashboard/analytics' },
  { id: 'progress', label: 'My Progress', icon: TrendingUp, route: '/dashboard/progress' },
  { id: 'certificates', label: 'Certificates', icon: Award, route: '/dashboard/certificates' },
  { id: 'profile', label: 'Profile', icon: User, route: '/dashboard/profile' },
  { id: 'settings', label: 'Settings', icon: Settings, route: '/dashboard/settings' },
];

function CircularProgress({ percent }: { percent: number }) {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
      <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-800" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#3B82F6"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute font-display text-xl font-bold text-slate-900 dark:text-white tabular-nums">
        {percent}%
      </span>
    </div>
  );
}

export function StudentDashboard({ subRoute }: { subRoute: string }) {
  const {
    state,
    session,
    navigate,
    theme,
    toggleTheme,
    aiConfigured,
    getCompletedLessonsFor,
    getAttendancePercent,
    isCertificateEligible,
    submitAssignment,
    recordQuizAttempt,
    appendChatMessages,
    clearChatHistory,
    updateProfile,
    markNotificationsRead,
  } = useApp();

  const studentId = session?.user.role === 'student' ? session.user.id : 'u-student-1';
  const student = state.users.find((u) => u.id === studentId) || state.users[0];
  const completedLessons = useMemo(() => new Set(getCompletedLessonsFor(studentId)), [getCompletedLessonsFor, studentId]);
  const allLessonsCount = useMemo(() => CURRICULUM_MODULES.reduce((s, m) => s + m.lessons.length, 0), []);
  const overallPct = allLessonsCount ? Math.round((completedLessons.size / allLessonsCount) * 100) : 0;

  const moduleStats = useMemo(
    () =>
      CURRICULUM_MODULES.map((m) => {
        const done = m.lessons.filter((l) => completedLessons.has(l.id)).length;
        return {
          name: `M${m.number}`,
          title: m.shortTitle,
          slug: m.slug,
          done,
          total: m.lessons.length,
          pct: Math.round((done / m.lessons.length) * 100),
        };
      }),
    [completedLessons],
  );

  const completedModulesCount = moduleStats.filter((m) => m.pct === 100).length;
  const studentSubs = state.assignmentSubmissions.filter((s) => s.studentId === studentId);
  const completedAssignments = studentSubs.filter((s) => s.status === 'Completed').length;
  const studentProjectSubs = state.projectSubmissions.filter((p) => p.studentId === studentId);
  const completedProjects = studentProjectSubs.filter((p) => p.status === 'Completed').length;
  const studentAttempts = state.quizAttempts.filter((a) => a.studentId === studentId);
  const avgQuizScore = studentAttempts.length
    ? Math.round(studentAttempts.reduce((s, a) => s + a.percentage, 0) / studentAttempts.length)
    : 0;
  const attendancePct = getAttendancePercent(studentId);
  const evalRec = state.evaluations[studentId];
  const certInfo = isCertificateEligible(studentId);
  const studentCert = state.certificates.find((c) => c.studentId === studentId);

  // Assignment modal/inline state
  const [selectedAsgId, setSelectedAsgId] = useState<string | null>(null);
  const [asgRepo, setAsgRepo] = useState('');
  const [asgNotes, setAsgNotes] = useState('');
  const [asgFile, setAsgFile] = useState('');

  // Quiz runner state
  const allQuizzes = useMemo(() => [...state.customQuizzes, ...QUIZ_BANK], [state.customQuizzes]);
  const [activeQuiz, setActiveQuiz] = useState<QuizDefinition | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [quizResult, setQuizResult] = useState<{ score: number; total: number; answers: number[]; quiz: QuizDefinition } | null>(null);

  useEffect(() => {
    if (!activeQuiz || quizResult) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeQuiz, quizResult]);

  // AI assistant state
  const [chatInput, setChatInput] = useState('');
  const [chatMode, setChatMode] = useState<'explain' | 'code' | 'project' | 'summary'>('explain');
  const [chatBusy, setChatBusy] = useState(false);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    fullName: student.fullName,
    college: student.college || '',
    degree: student.degree || '',
    branch: student.branch || '',
    githubUrl: student.githubUrl || '',
    linkedinUrl: student.linkedinUrl || '',
  });

  const handleStartQuiz = (quiz: QuizDefinition) => {
    setActiveQuiz(quiz);
    setQuizResult(null);
    setQIndex(0);
    setAnswers(new Array(quiz.questions.length).fill(-1));
    setSecondsLeft(quiz.durationMinutes * 60);
  };

  const handleFinishQuiz = () => {
    if (!activeQuiz) return;
    const score = activeQuiz.questions.reduce(
      (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
      0,
    );
    const total = activeQuiz.questions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= activeQuiz.passingPercent;
    setQuizResult({ score, total, answers: [...answers], quiz: activeQuiz });
    recordQuizAttempt({
      quizId: activeQuiz.id,
      quizTitle: activeQuiz.title,
      studentId,
      score,
      total,
      percentage,
      passed,
      answers: [...answers],
    });
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed || chatBusy) return;
    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user' as const,
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatInput('');
    setChatBusy(true);
    try {
      const historyPayload = state.chatHistory.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: historyPayload, mode: chatMode }),
      });
      const data = await res.json();
      if (!res.ok) {
        appendChatMessages([
          userMsg,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            content: data.error || 'Unable to reach Gemini API.',
            timestamp: 'Notice',
            isError: true,
          },
        ]);
      } else {
        appendChatMessages([
          userMsg,
          {
            id: `a-${Date.now() + 1}`,
            role: 'assistant',
            content: data.reply,
            citations: data.citations,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
    } catch {
      appendChatMessages([
        userMsg,
        {
          id: `a-${Date.now() + 1}`,
          role: 'assistant',
          content: 'Network error communicating with /api/ai/assistant.',
          timestamp: 'Error',
          isError: true,
        },
      ]);
    } finally {
      setChatBusy(false);
    }
  };

  const quizChartData = studentAttempts
    .slice()
    .reverse()
    .map((a, idx) => ({ label: `A${idx + 1}`, score: a.percentage, title: a.quizTitle }));

  const activeRoute = `/dashboard${subRoute === 'overview' ? '' : `/${subRoute}`}`;
  const breadcrumb = `Student Portal / ${
    STUDENT_NAV.find((n) => n.route === activeRoute)?.label || 'Overview'
  }`;

  const chartTextColor = theme === 'dark' ? '#94A3B8' : '#475569';
  const chartGridColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';

  return (
    <DashboardShell
      roleLabel="Student Workspace"
      navItems={STUDENT_NAV}
      activeRoute={activeRoute}
      breadcrumb={breadcrumb}
    >
      {/* OVERVIEW */}
      {subRoute === 'overview' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Welcome back, {student.fullName.split(' ')[0]}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Cohort KW-AI-2026-B1 · Week 8 of 12 (Demo Mode records)
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/curriculum/generative-ai-llms')}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors self-start sm:self-auto"
            >
              Continue Learning
            </button>
          </div>

          {/* KPI Grid + Circular progress */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-4 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex items-center gap-5">
              <CircularProgress percent={overallPct} />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Overall Course Completion</p>
                <p className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  {completedLessons.size} / {allLessonsCount} lessons
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                  {completedModulesCount} of 9 modules done
                </p>
              </div>
            </div>

            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Assignments Done', value: `${completedAssignments}/${state.assignments.length}` },
                { label: 'Projects Completed', value: `${completedProjects}/3` },
                { label: 'Avg Quiz Score', value: `${avgQuizScore}%` },
                { label: 'Attendance', value: `${attendancePct}%` },
              ].map((stat) => (
                <div key={stat.label} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-col justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</span>
                  <span className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums mt-2">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-4">
                Module Completion Breakdown
              </h2>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={moduleStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: chartTextColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fill: chartTextColor, fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: theme === 'dark' ? '#0F172A' : '#FFFFFF',
                        borderColor: chartGridColor,
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="pct" name="Completed %" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-4">
                Assessment Score Trend
              </h2>
              {quizChartData.length === 0 ? (
                <div className="h-60 flex items-center justify-center text-xs text-slate-500">
                  Complete a quiz to populate your performance trend.
                </div>
              ) : (
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={quizChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} vertical={false} />
                      <XAxis dataKey="label" tick={{ fill: chartTextColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: chartTextColor, fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: theme === 'dark' ? '#0F172A' : '#FFFFFF',
                          borderColor: chartGridColor,
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                      />
                      <Line type="monotone" dataKey="score" name="Score %" stroke="#6366F1" strokeWidth={2.5} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          {/* Upcoming deadlines + Daily learning tasks + Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Upcoming Deadlines
              </h2>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {state.assignments.slice(-3).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => navigate('/dashboard/assignments')}
                    className="w-full py-2.5 text-left hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{a.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">Due {a.dueDate} · {a.moduleTitle}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Recommended Next Steps
              </h2>
              <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                <li className="pb-2 border-b border-slate-100 dark:border-slate-800">Finish Module 7 lessons on FAISS/ChromaDB and hallucination evaluation.</li>
                <li className="pb-2 border-b border-slate-100 dark:border-slate-800">Complete remaining milestones in Project 2 & Project 3 for certificate eligibility.</li>
                <li>Attempt Module 5 (Computer Vision) and Module 6 (NLP) timed assessments.</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Activity & Notices
                </h2>
                <button
                  type="button"
                  onClick={markNotificationsRead}
                  className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Mark read
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {state.notifications.map((n) => (
                  <div key={n.id} className="py-2.5">
                    <p className={`text-xs font-medium ${n.read ? 'text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                      {n.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CURRICULUM QUICK TRACK */}
      {(subRoute === 'curriculum' || subRoute === 'progress') && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {subRoute === 'progress' ? 'My Learning Progress' : 'Curriculum Modules'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 tabular-nums">
              {completedLessons.size} of {allLessonsCount} lessons completed ({overallPct}%)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {moduleStats.map((ms) => (
              <button
                key={ms.slug}
                type="button"
                onClick={() => navigate(`/curriculum/${ms.slug}`)}
                className="text-left p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] hover:border-blue-500/50 transition-colors"
              >
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span className="font-mono">{ms.name}</span>
                  <span className="font-mono tabular-nums">{ms.pct}%</span>
                </div>
                <p className="font-display font-semibold text-slate-900 dark:text-white">{ms.title}</p>
                <p className="text-xs text-slate-500 mt-1 tabular-nums">{ms.done}/{ms.total} lessons</p>
                <div className="mt-3 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${ms.pct}%` }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PROJECTS */}
      {subRoute === 'projects' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">My AI Projects</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Complete all 3 industry projects to meet certification requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {INDUSTRY_PROJECTS.map((proj) => {
              const sub = studentProjectSubs.find((p) => p.projectId === proj.id);
              const doneMs = sub?.completedMilestoneIds.length || 0;
              return (
                <div key={proj.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-col">
                  <p className="text-xs text-slate-500">Project {proj.number} · {sub?.status || 'Not started'}</p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">{proj.title}</h2>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 flex-1">{proj.overview}</p>
                  <p className="mt-4 text-xs font-mono tabular-nums text-slate-500">
                    Milestones: {doneMs}/{proj.milestones.length} {sub?.score !== undefined ? `· Score: ${sub.score}/100` : ''}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${proj.slug}`)}
                    className="mt-4 w-full py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
                  >
                    Open Project Workspace
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ASSIGNMENTS */}
      {subRoute === 'assignments' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Assignments Portal</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Submit GitHub repositories and review mentor feedback.
            </p>
          </div>
          <div className="space-y-4">
            {state.assignments.map((asg) => {
              const sub = studentSubs.find((s) => s.assignmentId === asg.id);
              const isOpen = selectedAsgId === asg.id;
              return (
                <div key={asg.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {asg.moduleTitle} · {asg.difficulty} · Max {asg.maxMarks} marks · Due {asg.dueDate}
                      </p>
                      <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-0.5">
                        {asg.title}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{asg.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {sub?.status || 'Not started'}
                      </p>
                      {sub?.marksAwarded !== undefined && (
                        <p className="text-xs font-mono tabular-nums text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {sub.marksAwarded}/{asg.maxMarks} marks
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Instructions: {asg.instructions}
                  </p>
                  {sub?.mentorFeedback && (
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#090F1B] border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                      <strong>Mentor Feedback:</strong> {sub.mentorFeedback}
                    </div>
                  )}
                  {isOpen ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        submitAssignment(asg.id, asgRepo, asgNotes, asgFile || undefined);
                        setSelectedAsgId(null);
                        setAsgRepo('');
                        setAsgNotes('');
                        setAsgFile('');
                      }}
                      className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3"
                    >
                      <input
                        type="url"
                        required
                        value={asgRepo}
                        onChange={(e) => setAsgRepo(e.target.value)}
                        placeholder="https://github.com/username/assignment-repo"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
                      />
                      <textarea
                        rows={2}
                        value={asgNotes}
                        onChange={(e) => setAsgNotes(e.target.value)}
                        placeholder="Notes for mentor reviewer..."
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
                      />
                      <input
                        type="file"
                        onChange={(e) => setAsgFile(e.target.files?.[0]?.name || '')}
                        className="text-xs text-slate-500"
                      />
                      <div className="flex gap-2">
                        <button type="submit" className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500">
                          Submit Assignment
                        </button>
                        <button type="button" onClick={() => setSelectedAsgId(null)} className="px-4 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700">
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAsgId(asg.id);
                        setAsgRepo(sub?.githubUrl || '');
                      }}
                      className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {sub ? 'Update Submission' : 'Submit Solution'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* QUIZZES */}
      {subRoute === 'quizzes' && (
        <div className="space-y-6">
          {!activeQuiz ? (
            <>
              <div>
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Quizzes & Technical Assessments
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Timed 10-question assessments across every core module. Correct answers remain hidden until submission.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {allQuizzes.map((qz) => {
                  const last = studentAttempts.find((a) => a.quizId === qz.id);
                  return (
                    <div key={qz.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-col">
                      <p className="text-xs text-slate-500">
                        {qz.questions.length} questions · {qz.durationMinutes} min · Pass {qz.passingPercent}%
                      </p>
                      <h2 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                        {qz.title}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500 flex-1">{qz.moduleTitle}</p>
                      {last && (
                        <p className="mt-3 text-xs font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                          Last attempt: {last.score}/{last.total} ({last.percentage}%)
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => handleStartQuiz(qz)}
                        className="mt-4 w-full py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
                      >
                        {last ? 'Retake Assessment' : 'Start Assessment'}
                      </button>
                    </div>
                  );
                })}
              </div>
              {studentAttempts.length > 0 && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Attempt History</h2>
                  </div>
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {studentAttempts.map((a) => (
                        <tr key={a.id}>
                          <td className="py-2.5 px-4 text-slate-800 dark:text-slate-200">{a.quizTitle}</td>
                          <td className="py-2.5 px-4 font-mono tabular-nums text-right text-slate-900 dark:text-white">{a.score}/{a.total} ({a.percentage}%)</td>
                          <td className="py-2.5 px-4 text-xs text-right text-slate-500">{a.passed ? 'Passed' : 'Review'} · {a.completedAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : quizResult ? (
            <div className="space-y-6">
              <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">{quizResult.quiz.title}</p>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                    Score: {quizResult.score} / {quizResult.total} ({Math.round((quizResult.score / quizResult.total) * 100)}%)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => { setActiveQuiz(null); setQuizResult(null); }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500"
                >
                  Back to Assessments
                </button>
              </div>
              <div className="space-y-3">
                {quizResult.quiz.questions.map((q, idx) => {
                  const chosen = quizResult.answers[idx];
                  const correct = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-2">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {idx + 1}. {q.prompt}
                      </p>
                      <p className={`text-xs font-medium ${correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                        Your answer: {chosen >= 0 ? q.options[chosen] : 'Unanswered'} {correct ? '— Correct' : `— Correct answer: ${q.options[q.correctIndex]}`}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Explanation: {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">{activeQuiz.title}</h2>
                  <p className="text-xs text-slate-500 tabular-nums">Question {qIndex + 1} of {activeQuiz.questions.length}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-sm tabular-nums text-amber-600 dark:text-amber-400">
                  <Clock className="w-4 h-4" />
                  {String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:{String(secondsLeft % 60).padStart(2, '0')}
                </span>
              </div>

              <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-4">
                <p className="text-base font-medium text-slate-900 dark:text-white">
                  {activeQuiz.questions[qIndex].prompt}
                </p>
                <div className="space-y-2">
                  {activeQuiz.questions[qIndex].options.map((opt, optIdx) => {
                    const selected = answers[qIndex] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => {
                            const next = [...prev];
                            next[qIndex] = optIdx;
                            return next;
                          });
                        }}
                        className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors ${
                          selected
                            ? 'border-blue-600 bg-blue-600/10 text-blue-700 dark:text-blue-300 font-medium'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeQuiz.questions.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQIndex(idx)}
                      className={`w-8 h-8 text-xs font-mono rounded-md ${
                        idx === qIndex
                          ? 'bg-blue-600 text-white'
                          : answers[idx] >= 0
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveQuiz(null)}
                    className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700"
                  >
                    Exit
                  </button>
                  {qIndex < activeQuiz.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setQIndex((i) => i + 1)}
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinishQuiz}
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
                    >
                      Submit Quiz
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* AI LEARNING ASSISTANT */}
      {subRoute === 'assistant' && (
        <div className="flex flex-col h-[calc(100vh-10rem)] max-h-[760px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                AI Learning Assistant
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Server-side Gemini API · {aiConfigured === true ? 'Connected' : aiConfigured === false ? 'API key unset (add GEMINI_API_KEY in Secrets)' : 'Checking server...'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                {(['explain', 'code', 'project', 'summary'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setChatMode(m)}
                    className={`px-2.5 py-1 text-xs rounded-md capitalize ${
                      chatMode === m
                        ? 'bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white font-medium shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={clearChatHistory}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Clear conversation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {state.chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-3xl rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'ml-auto bg-blue-600 text-white'
                    : msg.isError
                      ? 'bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300'
                      : 'bg-slate-100 dark:bg-[#090F1B] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                {msg.content}
                {msg.citations && msg.citations.length > 0 && (
                  <p className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-800 text-[11px] opacity-75">
                    Sources: {msg.citations.join(' · ')}
                  </p>
                )}
              </div>
            ))}
            {chatBusy && (
              <div className="inline-flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Generating response...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSendChat} className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about Python, ML pipelines, RAG, LangGraph, or capstone projects..."
              className="flex-1 px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={chatBusy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      )}

      {/* ANALYTICS / RUBRIC */}
      {subRoute === 'analytics' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Performance Analytics & 100-Mark Evaluation
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Mentor-recorded evaluation breakdown and quiz scores (Demo Mode).
            </p>
          </div>
          {evalRec && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-4">
                <p className="text-xs text-slate-500">Total Evaluation Score</p>
                <p className="font-display text-4xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {evalRec.totalMarks} / 100
                </p>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  Standing: {evalRec.grade}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                  Mentor remarks: {evalRec.remarks}
                </p>
              </div>
              <div className="lg:col-span-7 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {[
                      ['Attendance', evalRec.criteria.attendance, 5],
                      ['Technical knowledge', evalRec.criteria.technicalKnowledge, 10],
                      ['Practical lab performance', evalRec.criteria.practicalLab, 10],
                      ['Weekly assignments', evalRec.criteria.weeklyAssignments, 10],
                      ['Coding standards', evalRec.criteria.codingStandards, 5],
                      ['GitHub activity', evalRec.criteria.githubActivity, 5],
                      ['Project implementation (P1=8, P2=7, P3=10)', evalRec.criteria.projectImplementation, 25],
                      ['Model performance', evalRec.criteria.modelPerformance, 8],
                      ['Communication', evalRec.criteria.communication, 4],
                      ['Teamwork', evalRec.criteria.teamwork, 3],
                      ['Project presentation', evalRec.criteria.projectPresentation, 5],
                      ['Final technical viva', evalRec.criteria.technicalViva, 10],
                    ].map(([label, score, max]) => (
                      <tr key={label as string}>
                        <td className="py-1.5 text-slate-700 dark:text-slate-300">{label}</td>
                        <td className="py-1.5 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                          {score} / {max}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          <WeeklyProgressTracker
            studentId={studentId}
            internName={session?.user.fullName || 'Ananya Rao'}
          />
        </div>
      )}

      {/* CERTIFICATES */}
      {subRoute === 'certificates' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Certificates & Eligibility
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Completion requires ≥80% attendance, ≥60 marks (≥50% project, ≥5/10 viva), all 3 projects submitted, and administrator approval. Participation requires ≥60% attendance.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
              <p className="text-xs text-slate-500">Attendance Requirement</p>
              <p className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">{certInfo.attendancePct}% / 80%</p>
              <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                {certInfo.attendancePct >= 80
                  ? 'Completion threshold met'
                  : certInfo.attendancePct >= 60
                    ? 'Participation threshold met'
                    : 'Below threshold'}
              </p>
            </div>
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
              <p className="text-xs text-slate-500">Industry Projects</p>
              <p className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">{certInfo.completedProjects} / 3</p>
              <p className="mt-1 text-xs text-slate-500">{certInfo.completedProjects >= 3 ? 'All projects approved' : 'Remaining projects in progress'}</p>
            </div>
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
              <p className="text-xs text-slate-500">Certificate Status</p>
              <p className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">{studentCert?.status || 'Not issued'}</p>
              <p className="mt-1 text-xs font-mono text-slate-500">{studentCert?.certificateId || 'Pending admin review'}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/certifications')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500"
            >
              <Award className="w-3.5 h-3.5" />
              <span>View All 12 Credentials &amp; Calculator</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/verify-certificate')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Open Verification Registry</span>
            </button>
            {studentCert && studentCert.status === 'Approved' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Certificate</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* PROFILE */}
      {subRoute === 'profile' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateProfile(profileForm);
          }}
          className="max-w-2xl p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-4"
        >
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Student Profile</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Full Name
              <input value={profileForm.fullName} onChange={(e) => setProfileForm((p) => ({ ...p, fullName: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              College / University
              <input value={profileForm.college} onChange={(e) => setProfileForm((p) => ({ ...p, college: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Degree
              <input value={profileForm.degree} onChange={(e) => setProfileForm((p) => ({ ...p, degree: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Branch
              <input value={profileForm.branch} onChange={(e) => setProfileForm((p) => ({ ...p, branch: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              GitHub URL
              <input value={profileForm.githubUrl} onChange={(e) => setProfileForm((p) => ({ ...p, githubUrl: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              LinkedIn URL
              <input value={profileForm.linkedinUrl} onChange={(e) => setProfileForm((p) => ({ ...p, linkedinUrl: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
          </div>
          <button type="submit" className="px-5 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500">
            Save Profile
          </button>
        </form>
      )}

      {/* SETTINGS */}
      {subRoute === 'settings' && (
        <div className="max-w-xl p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Preferences</h1>
          <div className="flex items-center justify-between py-3 border-y border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">Interface Theme</p>
              <p className="text-xs text-slate-500">Currently using {theme} mode.</p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Switch to {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
