import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ApplicationRecord,
  ApplicationStatus,
  AssignmentRecord,
  AttendanceStatus,
  AuthSession,
  BatchRecord,
  BrandingConfig,
  CertificateRecord,
  ChatMessage,
  ContactInquiry,
  EvaluationCriteria,
  PlatformState,
  QuizAttempt,
  QuizDefinition,
  SubmissionStatus,
  UserRecord,
  UserRole,
  computeEvaluationTotal,
  computeGrade,
} from '../types';
import { DEMO_STORAGE_KEY, createSeedState } from '../data/seed';
import { CURRICULUM_MODULES } from '../data/curriculum';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'error';
}

interface AppContextValue {
  route: string;
  navigate: (to: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  state: PlatformState;
  session: AuthSession | null;
  aiConfigured: boolean | null;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  demoTourOpen: boolean;
  setDemoTourOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  pushToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;

  // Auth actions
  demoLogin: (role: UserRole, redirectTo?: string) => Promise<boolean>;
  credentialsLogin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  registerStudent: (fullName: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;

  // Student learning actions
  toggleLessonComplete: (lessonId: string, studentId?: string) => void;
  toggleModuleComplete: (moduleId: string, studentId?: string) => void;
  toggleBookmarkResource: (resourceId: string) => void;
  submitAssignment: (assignmentId: string, githubUrl: string, notes: string, fileName?: string) => void;
  toggleProjectMilestone: (projectId: string, milestoneId: string, studentId?: string) => void;
  submitProject: (projectId: string, repoUrl: string, demoUrl: string, notes: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;
  appendChatMessages: (messages: ChatMessage[]) => void;
  clearChatHistory: () => void;

  // Mentor actions
  createAssignment: (assignment: Omit<AssignmentRecord, 'id'>) => void;
  gradeAssignmentSubmission: (submissionId: string, marksAwarded: number, status: SubmissionStatus, mentorFeedback: string) => void;
  reviewProjectSubmission: (studentId: string, projectId: string, status: SubmissionStatus, score: number, mentorFeedback: string) => void;
  setAttendanceStatus: (studentId: string, date: string, status: AttendanceStatus) => void;
  saveEvaluation: (studentId: string, criteria: EvaluationCriteria, remarks: string) => void;
  addCustomQuiz: (quiz: QuizDefinition) => void;

  // Admin & public actions
  submitApplication: (app: Omit<ApplicationRecord, 'id' | 'referenceNumber' | 'status' | 'submittedAt'>) => ApplicationRecord;
  updateApplicationStatus: (appId: string, status: ApplicationStatus, reviewerNotes?: string) => void;
  approveCertificate: (studentId: string) => void;
  revokeCertificate: (certId: string) => void;
  createBatch: (batch: Omit<BatchRecord, 'id'>) => void;
  toggleUserActive: (userId: string) => void;
  updateUserRole: (userId: string, role: UserRole) => void;
  updateProfile: (updates: Partial<Pick<UserRecord, 'fullName' | 'college' | 'degree' | 'branch' | 'githubUrl' | 'linkedinUrl'>>) => void;
  updateBranding: (updates: Partial<BrandingConfig>) => void;
  submitContactInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'submittedAt'>) => void;
  markNotificationsRead: () => void;
  resetDemoData: () => void;

  // Derived helpers
  getAttendancePercent: (studentId: string) => number;
  getCompletedLessonsFor: (studentId: string) => string[];
  isCertificateEligible: (studentId: string) => { eligible: boolean; attendancePct: number; completedProjects: number };
}

const AppContext = createContext<AppContextValue | null>(null);

function loadInitialState(): PlatformState {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PlatformState;
      if (parsed && parsed.branding && Array.isArray(parsed.users)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to clean seed state if localStorage is unavailable or corrupted
  }
  return createSeedState();
}

function normalizePath(hashOrPath: string): string {
  const cleaned = hashOrPath.replace(/^#/, '') || '/';
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.hash || '/');
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('kodework_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [state, setState] = useState<PlatformState>(() => loadInitialState());
  // Auth session token stays strictly in React memory (never persisted in localStorage)
  const [session, setSession] = useState<AuthSession | null>(null);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [demoTourOpen, setDemoTourOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'success') => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('kodework_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Persist demo LMS state locally
  useEffect(() => {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Listen to hash changes for SPA navigation
  useEffect(() => {
    const onHash = () => setRoute(normalizePath(window.location.hash || '/'));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Keyboard shortcut Cmd/Ctrl+K for global search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Check server AI configuration status once
  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((res) => res.json())
      .then((data: { aiConfigured?: boolean }) => {
        if (!cancelled) setAiConfigured(Boolean(data.aiConfigured));
      })
      .catch(() => {
        if (!cancelled) setAiConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const navigate = useCallback((to: string) => {
    const normalized = normalizePath(to);
    setRoute(normalized);
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = normalized;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addAudit = useCallback((prev: PlatformState, action: string, entity: string, detail: string) => {
    const actor = session?.user.fullName || 'Guest Applicant';
    const role = session?.user.role ? session.user.role.toUpperCase() : 'PUBLIC';
    const entry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      actor,
      role,
      action,
      entity,
      detail,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };
    return [entry, ...prev.auditLogs].slice(0, 60);
  }, [session]);

  const demoLogin = useCallback(
    async (role: UserRole, redirectTo?: string) => {
      try {
        const res = await fetch('/api/auth/demo-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ role }),
        });
        const data = await res.json();
        if (!res.ok) {
          pushToast('Sign-in failed', data.error || 'Could not start demo session.', 'error');
          return false;
        }
        const matchedProfile =
          state.users.find((u) => u.id === data.user.id) || data.user;
        setSession({
          user: matchedProfile,
          token: data.token,
          isDemo: true,
        });
        const defaultTarget = role === 'admin' ? '/admin' : role === 'mentor' ? '/mentor' : '/dashboard';
        navigate(redirectTo || defaultTarget);
        pushToast(`Signed in as ${role.charAt(0).toUpperCase() + role.slice(1)} (Demo Mode)`, matchedProfile.fullName, 'info');
        return true;
      } catch {
        pushToast('Network error', 'Could not reach the authentication server.', 'error');
        return false;
      }
    },
    [navigate, pushToast, state.users],
  );

  const credentialsLogin = useCallback(
    async (email: string, password: string) => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || 'Invalid credentials.' };
        }
        setSession({ user: data.user, token: data.token, isDemo: false });
        navigate('/dashboard');
        pushToast('Welcome back', data.user.fullName);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach authentication server.' };
      }
    },
    [navigate, pushToast],
  );

  const registerStudent = useCallback(
    async (fullName: string, email: string, password: string) => {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || 'Registration failed.' };
        }
        setState((prev) => ({
          ...prev,
          users: [...prev.users, { ...data.user, batchId: 'batch-1' }],
        }));
        setSession({ user: data.user, token: data.token, isDemo: false });
        navigate('/dashboard');
        pushToast('Account created', `Welcome to ${state.branding.academyName}`);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach authentication server.' };
      }
    },
    [navigate, pushToast, state.branding.academyName],
  );

  const logout = useCallback(() => {
    setSession(null);
    navigate('/');
    pushToast('Signed out', 'You have exited the workspace.', 'info');
  }, [navigate, pushToast]);

  const activeStudentId = session?.user.role === 'student' ? session.user.id : 'u-student-1';

  const getCompletedLessonsFor = useCallback(
    (studentId: string) => state.completedLessonIds[studentId] || [],
    [state.completedLessonIds],
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string, studentId?: string) => {
      const targetId = studentId || activeStudentId;
      setState((prev) => {
        const current = new Set(prev.completedLessonIds[targetId] || []);
        const added = !current.has(lessonId);
        if (added) current.add(lessonId);
        else current.delete(lessonId);
        return {
          ...prev,
          completedLessonIds: {
            ...prev.completedLessonIds,
            [targetId]: Array.from(current),
          },
        };
      });
    },
    [activeStudentId],
  );

  const toggleModuleComplete = useCallback(
    (moduleId: string, studentId?: string) => {
      const targetId = studentId || activeStudentId;
      const mod = CURRICULUM_MODULES.find((m) => m.id === moduleId);
      if (!mod) return;
      const modLessonIds = mod.lessons.map((l) => l.id);
      setState((prev) => {
        const current = new Set(prev.completedLessonIds[targetId] || []);
        const allDone = modLessonIds.every((id) => current.has(id));
        modLessonIds.forEach((id) => {
          if (allDone) current.delete(id);
          else current.add(id);
        });
        pushToast(
          allDone ? 'Module reopened' : 'Module marked completed',
          mod.shortTitle,
          allDone ? 'info' : 'success',
        );
        return {
          ...prev,
          completedLessonIds: {
            ...prev.completedLessonIds,
            [targetId]: Array.from(current),
          },
        };
      });
    },
    [activeStudentId, pushToast],
  );

  const toggleBookmarkResource = useCallback(
    (resourceId: string) => {
      setState((prev) => {
        const exists = prev.bookmarkedResourceIds.includes(resourceId);
        const next = exists
          ? prev.bookmarkedResourceIds.filter((id) => id !== resourceId)
          : [...prev.bookmarkedResourceIds, resourceId];
        return { ...prev, bookmarkedResourceIds: next };
      });
    },
    [],
  );

  const submitAssignment = useCallback(
    (assignmentId: string, githubUrl: string, notes: string, fileName?: string) => {
      const studentId = activeStudentId;
      const studentName =
        state.users.find((u) => u.id === studentId)?.fullName || session?.user.fullName || 'Demo Student';
      const now = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const existingIdx = prev.assignmentSubmissions.findIndex(
          (s) => s.assignmentId === assignmentId && s.studentId === studentId,
        );
        const nextSubs = [...prev.assignmentSubmissions];
        if (existingIdx >= 0) {
          nextSubs[existingIdx] = {
            ...nextSubs[existingIdx],
            githubUrl,
            notes,
            fileName: fileName || nextSubs[existingIdx].fileName,
            status: 'Submitted',
            updatedAt: now,
          };
        } else {
          nextSubs.unshift({
            id: `sub-${Date.now()}`,
            assignmentId,
            studentId,
            studentName,
            githubUrl,
            notes,
            fileName,
            status: 'Submitted',
            submittedAt: now,
            updatedAt: now,
          });
        }
        return {
          ...prev,
          assignmentSubmissions: nextSubs,
          auditLogs: addAudit(prev, 'ASSIGNMENT_SUBMITTED', 'Assignment', `${studentName} submitted ${assignmentId}`),
        };
      });
      pushToast('Assignment submitted', 'Queued for mentor review.');
    },
    [activeStudentId, addAudit, pushToast, session?.user.fullName, state.users],
  );

  const toggleProjectMilestone = useCallback(
    (projectId: string, milestoneId: string, studentId?: string) => {
      const targetId = studentId || activeStudentId;
      const now = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const idx = prev.projectSubmissions.findIndex(
          (p) => p.projectId === projectId && p.studentId === targetId,
        );
        const next = [...prev.projectSubmissions];
        if (idx >= 0) {
          const cur = next[idx];
          const set = new Set(cur.completedMilestoneIds);
          if (set.has(milestoneId)) set.delete(milestoneId);
          else set.add(milestoneId);
          next[idx] = { ...cur, completedMilestoneIds: Array.from(set), updatedAt: now };
        } else {
          next.push({
            id: `psub-${Date.now()}`,
            projectId,
            studentId: targetId,
            completedMilestoneIds: [milestoneId],
            repoUrl: '',
            demoUrl: '',
            notes: '',
            status: 'In progress',
            updatedAt: now,
          });
        }
        return { ...prev, projectSubmissions: next };
      });
    },
    [activeStudentId],
  );

  const submitProject = useCallback(
    (projectId: string, repoUrl: string, demoUrl: string, notes: string) => {
      const targetId = activeStudentId;
      const now = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const idx = prev.projectSubmissions.findIndex(
          (p) => p.projectId === projectId && p.studentId === targetId,
        );
        const next = [...prev.projectSubmissions];
        if (idx >= 0) {
          next[idx] = { ...next[idx], repoUrl, demoUrl, notes, status: 'Submitted', updatedAt: now };
        } else {
          next.push({
            id: `psub-${Date.now()}`,
            projectId,
            studentId: targetId,
            completedMilestoneIds: [],
            repoUrl,
            demoUrl,
            notes,
            status: 'Submitted',
            updatedAt: now,
          });
        }
        return {
          ...prev,
          projectSubmissions: next,
          auditLogs: addAudit(prev, 'PROJECT_SUBMITTED', 'Project', `Submitted ${projectId}`),
        };
      });
      pushToast('Project submitted', 'Your mentor can now evaluate this project.');
    },
    [activeStudentId, addAudit, pushToast],
  );

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => {
      const full: QuizAttempt = {
        ...attempt,
        id: `qa-${Date.now()}`,
        completedAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        quizAttempts: [full, ...prev.quizAttempts],
      }));
      pushToast(
        attempt.passed ? 'Assessment passed' : 'Assessment recorded',
        `${attempt.score}/${attempt.total} (${attempt.percentage}%)`,
        attempt.passed ? 'success' : 'info',
      );
    },
    [pushToast],
  );

  const appendChatMessages = useCallback((messages: ChatMessage[]) => {
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, ...messages].slice(-40),
    }));
  }, []);

  const clearChatHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      chatHistory: prev.chatHistory.slice(0, 1),
    }));
    pushToast('Conversation cleared', 'Ready for a new question.', 'info');
  }, [pushToast]);

  const createAssignment = useCallback(
    (assignment: Omit<AssignmentRecord, 'id'>) => {
      setState((prev) => ({
        ...prev,
        assignments: [{ ...assignment, id: `asg-${Date.now()}` }, ...prev.assignments],
        auditLogs: addAudit(prev, 'ASSIGNMENT_CREATED', 'Assignment', assignment.title),
      }));
      pushToast('Assignment created', assignment.title);
    },
    [addAudit, pushToast],
  );

  const gradeAssignmentSubmission = useCallback(
    (submissionId: string, marksAwarded: number, status: SubmissionStatus, mentorFeedback: string) => {
      const now = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        assignmentSubmissions: prev.assignmentSubmissions.map((s) =>
          s.id === submissionId ? { ...s, marksAwarded, status, mentorFeedback, updatedAt: now } : s,
        ),
        auditLogs: addAudit(prev, 'ASSIGNMENT_GRADED', 'Submission', `Graded ${submissionId} (${marksAwarded} marks, ${status})`),
      }));
      pushToast('Grade saved', `Marked as ${status}`);
    },
    [addAudit, pushToast],
  );

  const reviewProjectSubmission = useCallback(
    (studentId: string, projectId: string, status: SubmissionStatus, score: number, mentorFeedback: string) => {
      const now = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const exists = prev.projectSubmissions.some((p) => p.studentId === studentId && p.projectId === projectId);
        const next = exists
          ? prev.projectSubmissions.map((p) =>
              p.studentId === studentId && p.projectId === projectId
                ? { ...p, status, score, mentorFeedback, updatedAt: now }
                : p,
            )
          : [
              ...prev.projectSubmissions,
              {
                id: `psub-${Date.now()}`,
                studentId,
                projectId,
                completedMilestoneIds: [],
                repoUrl: '',
                demoUrl: '',
                notes: '',
                status,
                score,
                mentorFeedback,
                updatedAt: now,
              },
            ];
        return {
          ...prev,
          projectSubmissions: next,
          auditLogs: addAudit(prev, 'PROJECT_EVALUATED', 'Project', `Evaluated ${projectId} (${score}/100, ${status})`),
        };
      });
      pushToast('Project review updated', `Status: ${status}`);
    },
    [addAudit, pushToast],
  );

  const setAttendanceStatus = useCallback((studentId: string, date: string, status: AttendanceStatus) => {
    setState((prev) => {
      const idx = prev.attendance.findIndex((a) => a.studentId === studentId && a.date === date);
      const next = [...prev.attendance];
      if (idx >= 0) {
        next[idx] = { ...next[idx], status };
      } else {
        next.push({
          id: `att-${Date.now()}`,
          studentId,
          batchId: 'batch-1',
          date,
          status,
        });
      }
      return { ...prev, attendance: next };
    });
  }, []);

  const saveEvaluation = useCallback(
    (studentId: string, criteria: EvaluationCriteria, remarks: string) => {
      const totalMarks = computeEvaluationTotal(criteria);
      const grade = computeGrade(totalMarks);
      const now = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        evaluations: {
          ...prev.evaluations,
          [studentId]: {
            studentId,
            mentorId: session?.user.id || 'u-mentor-1',
            criteria,
            totalMarks,
            grade,
            remarks,
            updatedAt: now,
          },
        },
        auditLogs: addAudit(prev, 'EVAL_UPDATED', 'Evaluation', `Saved ${totalMarks}/100 (${grade}) for ${studentId}`),
      }));
      pushToast('Evaluation saved', `${totalMarks}/100 · ${grade}`);
    },
    [addAudit, pushToast, session?.user.id],
  );

  const addCustomQuiz = useCallback(
    (quiz: QuizDefinition) => {
      setState((prev) => ({
        ...prev,
        customQuizzes: [quiz, ...prev.customQuizzes],
        auditLogs: addAudit(prev, 'QUIZ_CREATED', 'Quiz', quiz.title),
      }));
      pushToast('Quiz published', `${quiz.questions.length} questions added.`);
    },
    [addAudit, pushToast],
  );

  const submitApplication = useCallback(
    (appData: Omit<ApplicationRecord, 'id' | 'referenceNumber' | 'status' | 'submittedAt'>) => {
      const refNum = `KW-2027-${String(106 + state.applications.length).padStart(4, '0')}`;
      const record: ApplicationRecord = {
        ...appData,
        id: `app-${Date.now()}`,
        referenceNumber: refNum,
        status: 'Submitted',
        submittedAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        applications: [record, ...prev.applications],
        auditLogs: addAudit(prev, 'APP_SUBMITTED', 'Application', `${refNum} (${appData.fullName})`),
      }));
      pushToast('Application received', `Reference: ${refNum}`);
      return record;
    },
    [addAudit, pushToast, state.applications.length],
  );

  const updateApplicationStatus = useCallback(
    (appId: string, status: ApplicationStatus, reviewerNotes?: string) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === appId
            ? { ...a, status, reviewerNotes: reviewerNotes ?? a.reviewerNotes }
            : a,
        ),
        auditLogs: addAudit(prev, 'APP_STATUS_UPDATED', 'Application', `${appId} -> ${status}`),
      }));
      pushToast('Application updated', `Status changed to ${status}`);
    },
    [addAudit, pushToast],
  );

  const getAttendancePercent = useCallback(
    (studentId: string) => {
      const rows = state.attendance.filter((a) => a.studentId === studentId);
      if (rows.length === 0) return 0;
      const presentWeight = rows.reduce(
        (sum, r) => sum + (r.status === 'P' ? 1 : r.status === 'L' ? 0.5 : 0),
        0,
      );
      return Math.round((presentWeight / rows.length) * 100);
    },
    [state.attendance],
  );

  const isCertificateEligible = useCallback(
    (studentId: string) => {
      const attendancePct = getAttendancePercent(studentId);
      const completedProjects = state.projectSubmissions.filter(
        (p) => p.studentId === studentId && p.status === 'Completed',
      ).length;
      return {
        eligible: attendancePct >= 75 && completedProjects >= 3,
        attendancePct,
        completedProjects,
      };
    },
    [getAttendancePercent, state.projectSubmissions],
  );

  const approveCertificate = useCallback(
    (studentId: string) => {
      const student = state.users.find((u) => u.id === studentId);
      if (!student) return;
      const evalRec = state.evaluations[studentId];
      const now = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const existingIdx = prev.certificates.findIndex((c) => c.studentId === studentId);
        const next = [...prev.certificates];
        const code =
          existingIdx >= 0
            ? next[existingIdx].certificateId
            : `KWAI-2026-DEMO-${String(next.length + 1).padStart(3, '0')}`;
        const updated: CertificateRecord = {
          id: existingIdx >= 0 ? next[existingIdx].id : `cert-${Date.now()}`,
          certificateId: code,
          studentId,
          studentName: student.fullName,
          internshipTitle: `AI Engineering Internship (${prev.branding.programDuration} / ${prev.branding.totalHours} Hours)`,
          organizationName: prev.branding.organization,
          durationLabel: 'Oct 5, 2026 – Dec 25, 2026',
          completionDate: now,
          finalGrade: evalRec?.grade || 'Pass',
          finalScore: evalRec?.totalMarks || 0,
          authorizedSignatory: prev.branding.signatoryName,
          signatoryTitle: prev.branding.signatoryTitle,
          status: 'Approved',
          issuedAt: now,
        };
        if (existingIdx >= 0) next[existingIdx] = updated;
        else next.unshift(updated);
        return {
          ...prev,
          certificates: next,
          auditLogs: addAudit(prev, 'CERT_APPROVED', 'Certificate', `Approved ${code} for ${student.fullName}`),
        };
      });
      pushToast('Certificate approved', `Issued for ${student.fullName}`);
    },
    [addAudit, pushToast, state.evaluations, state.users],
  );

  const revokeCertificate = useCallback(
    (certId: string) => {
      setState((prev) => ({
        ...prev,
        certificates: prev.certificates.map((c) =>
          c.id === certId ? { ...c, status: 'Revoked' } : c,
        ),
        auditLogs: addAudit(prev, 'CERT_REVOKED', 'Certificate', `Revoked ${certId}`),
      }));
      pushToast('Certificate revoked', 'Verification status updated.', 'info');
    },
    [addAudit, pushToast],
  );

  const createBatch = useCallback(
    (batch: Omit<BatchRecord, 'id'>) => {
      setState((prev) => ({
        ...prev,
        batches: [...prev.batches, { ...batch, id: `batch-${Date.now()}` }],
        auditLogs: addAudit(prev, 'BATCH_CREATED', 'Batch', `${batch.code} — ${batch.name}`),
      }));
      pushToast('Batch created', batch.code);
    },
    [addAudit, pushToast],
  );

  const toggleUserActive = useCallback(
    (userId: string) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, active: !u.active } : u)),
        auditLogs: addAudit(prev, 'USER_TOGGLED', 'User', `Toggled active state for ${userId}`),
      }));
      pushToast('User status updated', undefined, 'info');
    },
    [addAudit, pushToast],
  );

  const updateUserRole = useCallback(
    (userId: string, role: UserRole) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, role } : u)),
        auditLogs: addAudit(prev, 'ROLE_UPDATED', 'User', `${userId} -> ${role}`),
      }));
      pushToast('Role updated', `Assigned role: ${role}`);
    },
    [addAudit, pushToast],
  );

  const updateProfile = useCallback(
    (updates: Partial<Pick<UserRecord, 'fullName' | 'college' | 'degree' | 'branch' | 'githubUrl' | 'linkedinUrl'>>) => {
      if (!session) return;
      const uid = session.user.id;
      setSession((prev) => (prev ? { ...prev, user: { ...prev.user, ...updates } } : null));
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === uid ? { ...u, ...updates } : u)),
      }));
      pushToast('Profile saved', 'Changes updated for this session.');
    },
    [pushToast, session],
  );

  const updateBranding = useCallback(
    (updates: Partial<BrandingConfig>) => {
      setState((prev) => ({
        ...prev,
        branding: { ...prev.branding, ...updates },
        auditLogs: addAudit(prev, 'BRANDING_UPDATED', 'Settings', 'Updated organization branding configuration'),
      }));
      pushToast('Branding updated', 'Changes applied across the platform.');
    },
    [addAudit, pushToast],
  );

  const submitContactInquiry = useCallback(
    (inquiry: Omit<ContactInquiry, 'id' | 'submittedAt'>) => {
      setState((prev) => ({
        ...prev,
        contactInquiries: [
          { ...inquiry, id: `inq-${Date.now()}`, submittedAt: new Date().toISOString().slice(0, 10) },
          ...prev.contactInquiries,
        ],
      }));
      pushToast('Message sent', 'Your inquiry has been logged in Demo Mode.');
    },
    [pushToast],
  );

  const markNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = createSeedState();
    setState(fresh);
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
    pushToast('Demo data reset', 'Restored initial seeded cohort records.', 'info');
  }, [pushToast]);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        theme,
        toggleTheme,
        state,
        session,
        aiConfigured,
        searchOpen,
        setSearchOpen,
        demoTourOpen,
        setDemoTourOpen,
        toasts,
        pushToast,
        dismissToast,
        demoLogin,
        credentialsLogin,
        registerStudent,
        logout,
        toggleLessonComplete,
        toggleModuleComplete,
        toggleBookmarkResource,
        submitAssignment,
        toggleProjectMilestone,
        submitProject,
        recordQuizAttempt,
        appendChatMessages,
        clearChatHistory,
        createAssignment,
        gradeAssignmentSubmission,
        reviewProjectSubmission,
        setAttendanceStatus,
        saveEvaluation,
        addCustomQuiz,
        submitApplication,
        updateApplicationStatus,
        approveCertificate,
        revokeCertificate,
        createBatch,
        toggleUserActive,
        updateUserRole,
        updateProfile,
        updateBranding,
        submitContactInquiry,
        markNotificationsRead,
        resetDemoData,
        getAttendancePercent,
        getCompletedLessonsFor,
        isCertificateEligible,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
