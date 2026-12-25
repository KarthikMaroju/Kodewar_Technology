import { useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Database,
  FileCheck,
  History,
  Layers,
  LayoutDashboard,
  RotateCcw,
  Settings,
  Users,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../../context/AppContext';
import { DashboardShell, SidebarNavItem } from './DashboardShell';
import { CURRICULUM_MODULES } from '../../data/curriculum';
import { ApplicationStatus, UserRole } from '../../types';
import { CodeBlock } from '../ui/CodeBlock';

const ADMIN_NAV: SidebarNavItem[] = [
  { id: 'overview', label: 'Analytics', icon: LayoutDashboard, route: '/admin' },
  { id: 'users', label: 'Users & Roles', icon: Users, route: '/admin/users' },
  { id: 'batches', label: 'Batches', icon: Layers, route: '/admin/batches' },
  { id: 'applications', label: 'Applications', icon: FileCheck, route: '/admin/applications' },
  { id: 'curriculum', label: 'Curriculum', icon: BookOpen, route: '/admin/curriculum' },
  { id: 'certificates', label: 'Certificates', icon: Award, route: '/admin/certificates' },
  { id: 'architecture', label: 'Architecture & DB', icon: Database, route: '/admin/architecture' },
  { id: 'audit', label: 'Audit Logs', icon: History, route: '/admin/audit' },
  { id: 'settings', label: 'Branding & Settings', icon: Settings, route: '/admin/settings' },
];

const ARCHITECTURE_DIAGRAM = `Browser Client (React 19 + TypeScript + Tailwind v4 + Recharts)
        │
        ├── Public Portal: Landing · Curriculum (240h) · Roadmap · Projects · Apply · Verify Cert
        ├── Student Workspace: Progress · Quizzes (90 Qs) · Assignments · AI Assistant · Certs
        ├── Mentor Portal: Cohort Scoped · Reviews · Attendance Matrix · 100-Mark Rubric
        └── Admin Control Panel: Users/RBAC · Batches · Applications · Approvals · Audit Logs
        │
        ▼  REST API (/api/*) with Zod Validation + Rate Limiting + HMAC/scrypt Auth
Express Backend (server.ts)
        ├── /api/auth/*            (scrypt hashed credentials & Demo Mode role tokens)
        ├── /api/ai/assistant      (Gemini Interactions API — gemini-helium)
        ├── /api/ai/generate-quiz  (Structured JSON Schema output)
        └── /api/ai/rag-query      (Chunk retrieval + grounded inline citations)
        │
        ▼  Production Database Blueprint (prisma/schema.prisma)
27 Relational MySQL Tables (Users, Roles, StudentProfiles, MentorProfiles, Batches,
Applications, Enrollments, Modules, Lessons, LearningProgress, Projects, Milestones,
Submissions, Assignments, Quizzes, Questions, Attempts, Attendance, Evaluations,
Feedback, Certificates, Resources, ChatSessions, ChatMessages, Notifications, AuditLogs)`;

export function AdminDashboard({ subRoute }: { subRoute: string }) {
  const {
    state,
    theme,
    aiConfigured,
    updateApplicationStatus,
    approveCertificate,
    revokeCertificate,
    isCertificateEligible,
    createBatch,
    toggleUserActive,
    updateUserRole,
    updateBranding,
    resetDemoData,
  } = useApp();

  const [brandingForm, setBrandingForm] = useState(state.branding);
  const [batchForm, setBatchForm] = useState({
    code: 'KW-AI-2027-B3',
    name: 'AI Engineering Cohort — Summer 2027',
    startDate: '2027-05-03',
    endDate: '2027-07-23',
    capacity: 30,
  });

  const activeRoute = `/admin${subRoute === 'overview' ? '' : `/${subRoute}`}`;
  const studentUsers = state.users.filter((u) => u.role === 'student');

  const cohortScores = studentUsers.map((s) => ({
    name: s.fullName.split(' ')[0],
    score: state.evaluations[s.id]?.totalMarks || 0,
  }));

  const chartTextColor = theme === 'dark' ? '#94A3B8' : '#475569';
  const chartGridColor = theme === 'dark' ? '#1E293B' : '#E2E8F0';

  return (
    <DashboardShell
      roleLabel="Administrator"
      navItems={ADMIN_NAV}
      activeRoute={activeRoute}
      breadcrumb={`Admin Console / ${ADMIN_NAV.find((n) => n.route === activeRoute)?.label || 'Analytics'}`}
    >
      {/* OVERVIEW */}
      {subRoute === 'overview' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Platform Control Panel
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {state.branding.academyName} · {state.branding.location} (Demo Mode metrics derived from live records)
              </p>
            </div>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Users', value: state.users.length },
              { label: 'Internship Batches', value: state.batches.length },
              { label: 'Open Applications', value: state.applications.length },
              { label: 'Approved Certificates', value: state.certificates.filter((c) => c.status === 'Approved').length },
            ].map((k) => (
              <div key={k.label} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
                <p className="text-xs text-slate-500">{k.label}</p>
                <p className="font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums mt-2">{k.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-500" />
                Cohort Evaluation Scores (out of 100)
              </h2>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cohortScores}>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: chartTextColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fill: chartTextColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: theme === 'dark' ? '#0F172A' : '#FFFFFF',
                        borderColor: chartGridColor,
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="score" name="Total Score" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                System Configuration Status
              </h2>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Gemini API (Server-side)</span>
                  <span className={aiConfigured ? 'text-emerald-500 font-medium' : 'text-amber-500 font-medium'}>
                    {aiConfigured ? 'Configured' : 'Unset'}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Persistence Mode</span>
                  <span className="text-slate-900 dark:text-white font-medium">Demo Local State + Prisma Blueprint</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Core Curriculum Hours</span>
                  <span className="font-mono text-slate-900 dark:text-white">240 hrs (12 wks)</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Audit Entries Recorded</span>
                  <span className="font-mono text-slate-900 dark:text-white">{state.auditLogs.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* USERS & ROLES */}
      {subRoute === 'users' && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">User & Role Management</h1>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">User</th>
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Role</th>
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Status</th>
                  <th className="py-2.5 px-4 text-right text-xs font-medium text-slate-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {state.users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-900 dark:text-white">{u.fullName}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={u.role}
                        onChange={(e) => updateUserRole(u.id, e.target.value as UserRole)}
                        className="px-2 py-1 text-xs rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white"
                      >
                        <option value="student">student</option>
                        <option value="mentor">mentor</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span className={u.active ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}>
                        {u.active ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => toggleUserActive(u.id)}
                        className="px-2.5 py-1 text-xs rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {u.active ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* BATCHES */}
      {subRoute === 'batches' && (
        <div className="space-y-6">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Internship Batches</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createBatch({ ...batchForm, mentorId: 'u-mentor-1', status: 'Upcoming' });
            }}
            className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <input value={batchForm.code} onChange={(e) => setBatchForm((p) => ({ ...p, code: e.target.value }))} placeholder="Code" className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            <input value={batchForm.name} onChange={(e) => setBatchForm((p) => ({ ...p, name: e.target.value }))} placeholder="Batch Name" className="sm:col-span-2 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            <input type="date" value={batchForm.startDate} onChange={(e) => setBatchForm((p) => ({ ...p, startDate: e.target.value }))} className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            <button type="submit" className="py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500">
              Create Batch
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {state.batches.map((b) => (
              <div key={b.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
                <div className="flex justify-between text-xs text-slate-500">
                  <span className="font-mono">{b.code}</span>
                  <span>{b.status}</span>
                </div>
                <h2 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">{b.name}</h2>
                <p className="mt-2 text-xs font-mono text-slate-500">
                  {b.startDate} to {b.endDate} · Capacity {b.capacity}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* APPLICATIONS */}
      {subRoute === 'applications' && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Application Management</h1>
          <div className="space-y-3">
            {state.applications.map((app) => (
              <div key={app.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-500">{app.referenceNumber} · Submitted {app.submittedAt}</p>
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-0.5">{app.fullName}</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{app.college} · {app.degree} ({app.branch}) · Skills: {app.technicalSkills}</p>
                </div>
                <select
                  value={app.status}
                  onChange={(e) => updateApplicationStatus(app.id, e.target.value as ApplicationStatus)}
                  className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white self-start md:self-auto"
                >
                  {(['Submitted', 'Under review', 'Shortlisted', 'Interview scheduled', 'Selected', 'Rejected', 'Enrolled'] as ApplicationStatus[]).map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CURRICULUM OVERVIEW */}
      {subRoute === 'curriculum' && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Curriculum Allocation (240 Hours)</h1>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Module</th>
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Difficulty</th>
                  <th className="py-2.5 px-4 text-right text-xs font-medium text-slate-500">Lessons</th>
                  <th className="py-2.5 px-4 text-right text-xs font-medium text-slate-500">Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {CURRICULUM_MODULES.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2.5 px-4 text-slate-900 dark:text-white">{m.number}. {m.title}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-500">{m.difficulty}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">{m.lessons.length}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">{m.durationHours}h</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 dark:bg-[#090F1B] font-semibold">
                  <td className="py-2.5 px-4 text-slate-900 dark:text-white">Final Industry Project Phase</td>
                  <td className="py-2.5 px-4 text-xs text-slate-500">Capstone</td>
                  <td className="py-2.5 px-4 text-right font-mono text-slate-500">Weeks 11–12</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-blue-600 dark:text-blue-400">40h</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CERTIFICATES */}
      {subRoute === 'certificates' && (
        <div className="space-y-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Certificate Approvals</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Verify attendance ≥80% (completion) or ≥60% (participation), pass marks, and 3 submitted projects prior to issuing authorized certificates.
            </p>
          </div>
          <div className="space-y-3">
            {studentUsers.map((st) => {
              const info = isCertificateEligible(st.id);
              const cert = state.certificates.find((c) => c.studentId === st.id);
              return (
                <div key={st.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">{st.fullName}</h2>
                    <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                      Attendance: {info.attendancePct}% · Projects: {info.completedProjects}/3 · Status: {cert?.status || 'Not issued'} {cert ? `(${cert.certificateId})` : ''}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => approveCertificate(st.id)}
                      className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500"
                    >
                      {cert?.status === 'Approved' ? 'Reissue / Confirm' : 'Approve Certificate'}
                    </button>
                    {cert && cert.status === 'Approved' && (
                      <button
                        type="button"
                        onClick={() => revokeCertificate(cert.id)}
                        className="px-3.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ARCHITECTURE & DB */}
      {subRoute === 'architecture' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              System Architecture & Relational Schema
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Complete production blueprint documented in <span className="font-mono">prisma/schema.prisma</span> (27 normalized MySQL tables).
            </p>
          </div>
          <CodeBlock title="High-Level Platform Architecture" language="text" code={ARCHITECTURE_DIAGRAM} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {[
              ['Identity & Cohorts', 'Roles, Users, StudentProfiles, MentorProfiles, InternshipBatches, Enrollments, Applications'],
              ['Curriculum & Projects', 'Modules, Lessons, LearningProgress, Projects, ProjectMilestones, ProjectSubmissions, LearningResources'],
              ['Evaluation & Governance', 'Assignments, AssignmentSubmissions, Quizzes, Questions, QuizAttempts, Attendance, Evaluations, Feedback, Certificates, ChatSessions, ChatMessages, Notifications, AuditLogs'],
            ].map(([title, tables]) => (
              <div key={title} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
                <h2 className="font-semibold text-sm text-slate-900 dark:text-white mb-2">{title}</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-mono">{tables}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AUDIT LOGS */}
      {subRoute === 'audit' && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Audit History</h1>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Time</th>
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Actor</th>
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Action</th>
                  <th className="py-2.5 px-4 text-left text-xs font-medium text-slate-500">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {state.auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">{log.timestamp}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap">{log.actor} ({log.role})</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-blue-600 dark:text-blue-400 whitespace-nowrap">{log.action}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-600 dark:text-slate-400">{log.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* BRANDING & SETTINGS */}
      {subRoute === 'settings' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateBranding(brandingForm);
          }}
          className="max-w-2xl p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-4"
        >
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Configurable Company Branding
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Update organization name, tagline, location, contact email, or signatory—updates propagate across the platform immediately.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Academy Name
              <input value={brandingForm.academyName} onChange={(e) => setBrandingForm((p) => ({ ...p, academyName: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Organization
              <input value={brandingForm.organization} onChange={(e) => setBrandingForm((p) => ({ ...p, organization: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Tagline
              <input value={brandingForm.tagline} onChange={(e) => setBrandingForm((p) => ({ ...p, tagline: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Contact Email
              <input value={brandingForm.contactEmail} onChange={(e) => setBrandingForm((p) => ({ ...p, contactEmail: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="sm:col-span-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              Location
              <input value={brandingForm.location} onChange={(e) => setBrandingForm((p) => ({ ...p, location: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Certificate Signatory Field
              <input value={brandingForm.signatoryName} onChange={(e) => setBrandingForm((p) => ({ ...p, signatoryName: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Signatory Title
              <input value={brandingForm.signatoryTitle} onChange={(e) => setBrandingForm((p) => ({ ...p, signatoryTitle: e.target.value }))} className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white" />
            </label>
          </div>
          <button type="submit" className="px-5 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-500">
            Save Branding Configuration
          </button>
        </form>
      )}
    </DashboardShell>
  );
}
