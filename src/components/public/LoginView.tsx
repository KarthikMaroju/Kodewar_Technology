import { useState } from 'react';
import { ArrowRight, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

export function LoginView() {
  const { demoLogin, credentialsLogin, registerStudent, state } = useApp();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res =
        mode === 'signin'
          ? await credentialsLogin(email, password)
          : await registerStudent(fullName, email, password);
      if (!res.ok) setError(res.error || 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleDemo = async (role: UserRole) => {
    setBusy(true);
    try {
      await demoLogin(role);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      <div className="text-center max-w-xl mx-auto">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Role-Based Access Control · {state.branding.academyName}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Sign in to the platform
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Use an interview Demo Mode persona below for instant role walkthroughs, or register a student account backed by scrypt hashing on the server.
        </p>
      </div>

      {/* Clearly labeled Demo Mode Entry Points */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            role: 'student' as UserRole,
            icon: GraduationCap,
            title: 'Student Demo',
            name: 'Ananya Rao',
            desc: 'Dashboard, curriculum progress, assignments, quizzes, certificates, and Gemini AI assistant.',
          },
          {
            role: 'mentor' as UserRole,
            icon: Users,
            title: 'Mentor Demo',
            name: 'Arjun Kulkarni',
            desc: 'Review submissions, mark attendance, score the 100-mark rubric, and generate AI quizzes.',
          },
          {
            role: 'admin' as UserRole,
            icon: ShieldCheck,
            title: 'Administrator Demo',
            name: 'Priya Menon',
            desc: 'Applications queue, batches, user roles, certificate approvals, branding, Prisma schema, and audit log.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.role}
              type="button"
              disabled={busy}
              onClick={() => handleDemo(card.role)}
              className="group text-left p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] hover:border-blue-500/60 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Demo Mode</span>
              </div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {card.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{card.name}</p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mt-3 flex-1">
                {card.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>Enter as {card.role}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Standard Credentials Auth */}
      <div className="max-w-md mx-auto p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
        <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 mb-6">
          <button
            type="button"
            onClick={() => { setMode('signin'); setError(null); }}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
              mode === 'signin'
                ? 'bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(null); }}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
              mode === 'register'
                ? 'bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Create Student Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              minLength={mode === 'register' ? 8 : 1}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {error && (
            <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-60 transition-colors"
          >
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
