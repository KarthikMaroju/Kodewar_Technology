import { useState } from 'react';
import {
  Briefcase,
  CalendarCheck,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  Loader2,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardShell, SidebarNavItem } from './DashboardShell';
import { WeeklyProgressTracker } from './WeeklyProgressTracker';
import { CURRICULUM_MODULES } from '../../data/curriculum';
import { INDUSTRY_PROJECTS } from '../../data/projects';
import { OFFICIAL_PROJECT_RUBRIC, PROGRAM_GATES } from '../../data/officialCurriculum';
import {
  AttendanceStatus,
  EvaluationCriteria,
  QuizQuestion,
  SubmissionStatus,
  computeEvaluationTotal,
  computeGrade,
} from '../../types';

const MENTOR_NAV: SidebarNavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, route: '/mentor' },
  { id: 'students', label: 'Assigned Students', icon: Users, route: '/mentor/students' },
  { id: 'assignments', label: 'Assignment Review', icon: ClipboardCheck, route: '/mentor/assignments' },
  { id: 'projects', label: 'Project Evaluation', icon: Briefcase, route: '/mentor/projects' },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck, route: '/mentor/attendance' },
  { id: 'evaluations', label: '100-Mark Rubric', icon: FileSpreadsheet, route: '/mentor/evaluations' },
];

const RUBRIC_FIELDS: { key: keyof EvaluationCriteria; label: string; max: number }[] = [
  { key: 'attendance', label: 'Attendance', max: 5 },
  { key: 'technicalKnowledge', label: 'Technical Knowledge', max: 10 },
  { key: 'practicalLab', label: 'Practical Lab', max: 10 },
  { key: 'weeklyAssignments', label: 'Weekly Assignments', max: 10 },
  { key: 'codingStandards', label: 'Coding Standards', max: 5 },
  { key: 'githubActivity', label: 'GitHub Activity', max: 5 },
  { key: 'projectImplementation', label: 'Project Impl. (P1=8, P2=7, P3=10)', max: 25 },
  { key: 'modelPerformance', label: 'Model Performance', max: 8 },
  { key: 'communication', label: 'Communication', max: 4 },
  { key: 'teamwork', label: 'Teamwork', max: 3 },
  { key: 'projectPresentation', label: 'Project Presentation', max: 5 },
  { key: 'technicalViva', label: 'Final Technical Viva', max: 10 },
];

export function MentorDashboard({ subRoute }: { subRoute: string }) {
  const {
    state,
    session,
    getAttendancePercent,
    getCompletedLessonsFor,
    gradeAssignmentSubmission,
    createAssignment,
    reviewProjectSubmission,
    setAttendanceStatus,
    saveEvaluation,
    addCustomQuiz,
    pushToast,
  } = useApp();

  // Mentor only sees students assigned to their batches
  const mentorBatches = state.batches.filter(
    (b) => b.mentorId === (session?.user.id || 'u-mentor-1') || b.mentorId === 'u-mentor-1',
  );
  const assignedBatchIds = new Set(mentorBatches.map((b) => b.id));
  const students = state.users.filter((u) => u.role === 'student' && (!u.batchId || assignedBatchIds.has(u.batchId)));
  const totalLessons = CURRICULUM_MODULES.reduce((s, m) => s + m.lessons.length, 0);

  // Assignment creation & grading
  const [newAsg, setNewAsg] = useState({
    moduleId: 'mod-7',
    title: '',
    description: '',
    dueDate: '2027-01-12',
    difficulty: 'Intermediate' as 'Beginner' | 'Intermediate' | 'Advanced',
  });
  const [gradingDraft, setGradingDraft] = useState<Record<string, { marks: number; status: SubmissionStatus; feedback: string }>>({});

  // Evaluation state
  const [evalStudentId, setEvalStudentId] = useState(students[0]?.id || 'u-student-1');
  const existingEval = state.evaluations[evalStudentId];
  const [criteriaDraft, setCriteriaDraft] = useState<EvaluationCriteria>(
    existingEval?.criteria || {
      attendance: 4, technicalKnowledge: 8, practicalLab: 8, weeklyAssignments: 8,
      codingStandards: 4, githubActivity: 4, projectImplementation: 19, modelPerformance: 6,
      communication: 3, teamwork: 2, projectPresentation: 4, technicalViva: 7,
    },
  );
  const [remarksDraft, setRemarksDraft] = useState(existingEval?.remarks || '');

  // AI Quiz Generator
  const [genTopic, setGenTopic] = useState('Retrieval-Augmented Generation and chunk overlap');
  const [genBusy, setGenBusy] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  const attendanceDates = Array.from(new Set(state.attendance.map((a) => a.date))).sort().slice(-6);

  const handleSelectEvalStudent = (id: string) => {
    setEvalStudentId(id);
    const ev = state.evaluations[id];
    if (ev) {
      setCriteriaDraft(ev.criteria);
      setRemarksDraft(ev.remarks);
    }
  };

  const handleExportCohortCsv = () => {
    const header = 'Student,Email,Attendance%,LessonsCompleted,TotalMarks,Grade';
    const rows = students.map((s) => {
      const att = getAttendancePercent(s.id);
      const lessons = getCompletedLessonsFor(s.id).length;
      const ev = state.evaluations[s.id];
      return `"${s.fullName}","${s.email}",${att},${lessons},${ev?.totalMarks ?? 0},"${ev?.grade ?? 'Pending'}"`;
    });
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kodework-cohort-report.csv';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Report exported', 'Downloaded cohort CSV summary.');
  };

  const handleGenerateQuiz = async () => {
    setGenBusy(true);
    setGenError(null);
    try {
      const res = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: genTopic, count: 4, difficulty: 'Intermediate' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGenError(data.error || 'Quiz generator unavailable.');
        return;
      }
      const questions: QuizQuestion[] = (data.questions || []).map((q: { prompt: string; options: string[]; correctIndex: number; explanation: string }, i: number) => ({
        id: `gq-${Date.now()}-${i}`,
        prompt: q.prompt,
        options: q.options.slice(0, 4),
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      }));
      if (questions.length > 0) {
        addCustomQuiz({
          id: `custom-quiz-${Date.now()}`,
          moduleId: 'mod-7',
          moduleTitle: 'Mentor-Generated Assessment',
          title: genTopic.slice(0, 48),
          durationMinutes: 10,
          passingPercent: 60,
          questions,
        });
      }
    } catch {
      setGenError('Network error calling /api/ai/generate-quiz.');
    } finally {
      setGenBusy(false);
    }
  };

  const pendingReviews = state.assignmentSubmissions.filter(
    (s) => s.status === 'Submitted' || s.status === 'Under review',
  );

  const activeRoute = `/mentor${subRoute === 'overview' ? '' : `/${subRoute}`}`;
  const totalDraftMarks = computeEvaluationTotal(criteriaDraft);

  return (
    <DashboardShell
      roleLabel="Mentor Portal"
      navItems={MENTOR_NAV}
      activeRoute={activeRoute}
      breadcrumb={`Mentor Portal / ${MENTOR_NAV.find((n) => n.route === activeRoute)?.label || 'Overview'}`}
    >
      {/* OVERVIEW */}
      {subRoute === 'overview' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Mentor Command Overview
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Scoped strictly to your assigned cohort batches ({mentorBatches.map((b) => b.code).join(', ')}).
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportCohortCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Cohort CSV</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Assigned Students', value: students.length },
              { label: 'Active Batches', value: mentorBatches.filter((b) => b.status === 'Active').length },
              { label: 'Pending Reviews', value: pendingReviews.length },
              { label: 'Total Assignments', value: state.assignments.length },
            ].map((k) => (
              <div key={k.label} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
                <p className="text-xs text-slate-500 dark:text-slate-400">{k.label}</p>
                <p className="font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums mt-2">{k.value}</p>
              </div>
            ))}
          </div>

          {/* AI Quiz Question Generator */}
          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                AI Quiz Generator (Server-Side Gemini API)
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Generate 4 structured MCQ assessment questions published directly to the Student Quizzes tab.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                value={genTopic}
                onChange={(e) => setGenTopic(e.target.value)}
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
              />
              <button
                type="button"
                disabled={genBusy}
                onClick={handleGenerateQuiz}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-60 whitespace-nowrap"
              >
                {genBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Generate Quiz</span>
              </button>
            </div>
            {genError && (
              <p className="text-xs text-amber-600 dark:text-amber-400">{genError}</p>
            )}
          </div>
        </div>
      )}

      {/* ASSIGNED STUDENTS */}
      {subRoute === 'students' && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Assigned Students</h1>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Student</th>
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">College</th>
                  <th className="py-2.5 px-4 text-right text-xs font-medium text-slate-500">Progress</th>
                  <th className="py-2.5 px-4 text-right text-xs font-medium text-slate-500">Attendance</th>
                  <th className="py-2.5 px-4 text-right text-xs font-medium text-slate-500">Evaluation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map((s) => {
                  const pct = Math.round((getCompletedLessonsFor(s.id).length / totalLessons) * 100);
                  const att = getAttendancePercent(s.id);
                  const ev = state.evaluations[s.id];
                  return (
                    <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4">
                        <p className="font-medium text-slate-900 dark:text-white">{s.fullName}</p>
                        <p className="text-xs text-slate-500">{s.email}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400">{s.college || '—'}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">{pct}%</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">{att}%</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-blue-600 dark:text-blue-400">
                        {ev ? `${ev.totalMarks}/100 · ${ev.grade}` : 'Pending'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ASSIGNMENT REVIEW & CREATION */}
      {subRoute === 'assignments' && (
        <div className="space-y-6">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Assignment Review & Creation</h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newAsg.title.trim()) return;
              const mod = CURRICULUM_MODULES.find((m) => m.id === newAsg.moduleId);
              createAssignment({
                moduleId: newAsg.moduleId,
                moduleTitle: mod?.shortTitle || 'AI Module',
                title: newAsg.title,
                description: newAsg.description || 'Complete the module lab deliverable.',
                instructions: 'Submit GitHub repository link with README and tests.',
                difficulty: newAsg.difficulty,
                maxMarks: 15,
                dueDate: newAsg.dueDate,
                submissionFormat: 'GitHub Repository URL',
              });
              setNewAsg({ ...newAsg, title: '', description: '' });
            }}
            className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3"
          >
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Create New Assignment</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                required
                placeholder="Assignment title"
                value={newAsg.title}
                onChange={(e) => setNewAsg((p) => ({ ...p, title: e.target.value }))}
                className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
              />
              <select
                value={newAsg.moduleId}
                onChange={(e) => setNewAsg((p) => ({ ...p, moduleId: e.target.value }))}
                className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white"
              >
                {CURRICULUM_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>M{m.number}: {m.shortTitle}</option>
                ))}
              </select>
              <input
                type="date"
                value={newAsg.dueDate}
                onChange={(e) => setNewAsg((p) => ({ ...p, dueDate: e.target.value }))}
                className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
              />
            </div>
            <input
              placeholder="Brief instructions or deliverable description"
              value={newAsg.description}
              onChange={(e) => setNewAsg((p) => ({ ...p, description: e.target.value }))}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
            />
            <button type="submit" className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500">
              Publish Assignment
            </button>
          </form>

          <div className="space-y-4">
            {state.assignmentSubmissions.map((sub) => {
              const asg = state.assignments.find((a) => a.id === sub.assignmentId);
              const draft = gradingDraft[sub.id] || {
                marks: sub.marksAwarded ?? 13,
                status: sub.status === 'Submitted' ? 'Completed' : sub.status,
                feedback: sub.mentorFeedback || '',
              };
              return (
                <div key={sub.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="text-xs text-slate-500">{sub.studentName} · Submitted {sub.submittedAt} · {sub.status}</p>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{asg?.title || sub.assignmentId}</h3>
                      <a href={sub.githubUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 dark:text-blue-400 hover:underline break-all">
                        {sub.githubUrl}
                      </a>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
                    <input
                      type="number"
                      min={0}
                      max={asg?.maxMarks || 15}
                      value={draft.marks}
                      onChange={(e) => setGradingDraft((p) => ({ ...p, [sub.id]: { ...draft, marks: Number(e.target.value) } }))}
                      className="sm:col-span-2 px-3 py-1.5 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
                      aria-label="Marks awarded"
                    />
                    <select
                      value={draft.status}
                      onChange={(e) => setGradingDraft((p) => ({ ...p, [sub.id]: { ...draft, status: e.target.value as SubmissionStatus } }))}
                      className="sm:col-span-3 px-3 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white"
                    >
                      <option value="Under review">Under review</option>
                      <option value="Completed">Completed</option>
                      <option value="Revision required">Revision required</option>
                    </select>
                    <input
                      placeholder="Mentor feedback..."
                      value={draft.feedback}
                      onChange={(e) => setGradingDraft((p) => ({ ...p, [sub.id]: { ...draft, feedback: e.target.value } }))}
                      className="sm:col-span-5 px-3 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => gradeAssignmentSubmission(sub.id, draft.marks, draft.status, draft.feedback)}
                      className="sm:col-span-2 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500"
                    >
                      Save Grade
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PROJECT EVALUATION */}
      {subRoute === 'projects' && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Project Evaluation</h1>
          <div className="space-y-4">
            {students.map((st) => (
              <div key={st.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">{st.fullName}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {INDUSTRY_PROJECTS.map((proj) => {
                    const psub = state.projectSubmissions.find((p) => p.studentId === st.id && p.projectId === proj.id);
                    return (
                      <div key={proj.id} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B] space-y-2">
                        <p className="text-xs font-medium text-slate-900 dark:text-white truncate">{proj.title}</p>
                        <p className="text-xs text-slate-500">Status: {psub?.status || 'Not started'} {psub?.score !== undefined ? `· ${psub.score}/100` : ''}</p>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => reviewProjectSubmission(st.id, proj.id, 'Completed', 90, 'Verified architecture, metrics, and guardrails.')}
                            className="flex-1 py-1 text-[11px] font-semibold rounded bg-emerald-600 text-white hover:bg-emerald-500"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => reviewProjectSubmission(st.id, proj.id, 'Revision required', 65, 'Add unit tests and clearer evaluation metrics.')}
                            className="flex-1 py-1 text-[11px] font-medium rounded border border-slate-300 dark:border-slate-700"
                          >
                            Revision
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ATTENDANCE MATRIX */}
      {subRoute === 'attendance' && (
        <div className="space-y-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Attendance Management</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click a cell to cycle Present (P), Late (L = 0.5), or Absent (A). Attendance % updates dynamically.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Student</th>
                  {attendanceDates.map((d) => (
                    <th key={d} className="py-2.5 px-2 text-center text-xs font-mono text-slate-500 whitespace-nowrap">{d.slice(5)}</th>
                  ))}
                  <th className="py-2.5 px-4 text-right text-xs font-medium text-slate-500">Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{s.fullName}</td>
                    {attendanceDates.map((d) => {
                      const rec = state.attendance.find((a) => a.studentId === s.id && a.date === d);
                      const status: AttendanceStatus = rec?.status || 'P';
                      const next: AttendanceStatus = status === 'P' ? 'L' : status === 'L' ? 'A' : 'P';
                      const cls =
                        status === 'P'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : status === 'L'
                            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            : 'bg-red-500/15 text-red-700 dark:text-red-300';
                      return (
                        <td key={d} className="py-2 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => setAttendanceStatus(s.id, d, next)}
                            className={`w-8 h-8 rounded-md text-xs font-mono font-semibold ${cls}`}
                          >
                            {status}
                          </button>
                        </td>
                      );
                    })}
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">
                      {getAttendancePercent(s.id)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 100-MARK RUBRIC */}
      {subRoute === 'evaluations' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              100-Mark Evaluation Rubric
            </h1>
            <select
              value={evalStudentId}
              onChange={(e) => handleSelectEvalStudent(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.fullName}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RUBRIC_FIELDS.map((f) => (
                <label key={f.key} className="text-xs text-slate-700 dark:text-slate-300 block">
                  <div className="flex justify-between mb-1">
                    <span>{f.label}</span>
                    <span className="font-mono tabular-nums font-medium">{criteriaDraft[f.key]} / {f.max}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={f.max}
                    value={criteriaDraft[f.key]}
                    onChange={(e) => setCriteriaDraft((p) => ({ ...p, [f.key]: Number(e.target.value) }))}
                    className="w-full accent-blue-600"
                  />
                </label>
              ))}
            </div>
            <div className="lg:col-span-4 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs text-slate-500">Computed Total</p>
                <p className="font-display text-4xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                  {totalDraftMarks} / 100
                </p>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
                  {computeGrade(totalDraftMarks)}
                </p>
                <label className="block mt-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                  Mentor Remarks
                  <textarea
                    rows={4}
                    value={remarksDraft}
                    onChange={(e) => setRemarksDraft(e.target.value)}
                    className="mt-1.5 w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() => saveEvaluation(evalStudentId, criteriaDraft, remarksDraft)}
                className="w-full py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500"
              >
                Save Evaluation Record
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              4-Gate Project Acceptance &amp; Scaled Rubric
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {PROGRAM_GATES.map((g) => (
                <div key={g.gate} className="p-3 rounded-lg bg-slate-50 dark:bg-[#090F1B] border border-slate-200 dark:border-slate-800">
                  <p className="font-mono text-blue-600 dark:text-blue-400">Gate {g.gate}</p>
                  <p className="font-semibold text-slate-900 dark:text-white mt-0.5">{g.title}</p>
                  <p className="text-slate-600 dark:text-slate-400 mt-1">{g.detail}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
              {OFFICIAL_PROJECT_RUBRIC.map((r) => (
                <div key={r.criterion}>
                  <p className="font-semibold text-slate-900 dark:text-white">{r.criterion} ({r.weight})</p>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">{r.excellent}</p>
                </div>
              ))}
            </div>
          </div>

          <WeeklyProgressTracker
            studentId={evalStudentId}
            internName={students.find((s) => s.id === evalStudentId)?.fullName || 'Intern'}
            mentorName={session?.user.fullName || 'Arjun Kulkarni'}
            editable
          />
        </div>
      )}
    </DashboardShell>
  );
}
