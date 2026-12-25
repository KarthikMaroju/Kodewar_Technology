import { AppProvider, useApp } from './context/AppContext';
import { PublicNavbar } from './components/public/PublicNavbar';
import { PublicFooter } from './components/public/PublicFooter';
import { LandingPage } from './components/public/LandingPage';
import { CurriculumView } from './components/public/CurriculumView';
import { CertificationsView } from './components/public/CertificationsView';
import { PrepHubView } from './components/public/PrepHubView';
import { RoadmapView } from './components/public/RoadmapView';
import { ProjectsView } from './components/public/ProjectsView';
import { ResourcesView } from './components/public/ResourcesView';
import { ApplyView } from './components/public/ApplyView';
import { VerifyCertificateView } from './components/public/VerifyCertificateView';
import { LoginView } from './components/public/LoginView';
import { AboutContactView } from './components/public/AboutContactView';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { MentorDashboard } from './components/dashboard/MentorDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { GlobalSearch } from './components/ui/GlobalSearch';
import { ToastContainer } from './components/ui/ToastContainer';
import { DemoTourModal } from './components/ui/DemoTourModal';
import { Lock } from 'lucide-react';

function RoleGate({
  required,
  children,
}: {
  required: 'student' | 'mentor' | 'admin';
  children: React.ReactNode;
}) {
  const { session, demoLogin, navigate } = useApp();

  if (!session) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#060A14]">
        <PublicNavbar />
        <main className="flex-1 max-w-xl mx-auto px-5 py-20 text-center space-y-5">
          <Lock className="w-8 h-8 text-blue-500 mx-auto" />
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Sign in required for {required} portal
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Access is protected by role-based routing. Continue with a Demo Mode session or sign in with your account.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => demoLogin(required)}
              className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
            >
              Enter {required.charAt(0).toUpperCase() + required.slice(1)} Demo
            </button>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="px-5 py-2.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              Go to Sign In
            </button>
          </div>
        </main>
        <PublicFooter />
      </div>
    );
  }

  // Enforce RBAC strictly (students cannot open /admin or /mentor)
  if (session.user.role !== required) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#060A14]">
        <PublicNavbar />
        <main className="flex-1 max-w-xl mx-auto px-5 py-20 text-center space-y-5">
          <Lock className="w-8 h-8 text-amber-500 mx-auto" />
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Role access restricted
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            You are currently signed in as <strong className="text-slate-900 dark:text-white">{session.user.role}</strong>. This workspace requires the <strong className="text-slate-900 dark:text-white">{required}</strong> role.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {session.isDemo && (
              <button
                type="button"
                onClick={() => demoLogin(required)}
                className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
              >
                Switch Demo Role to {required}
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate(session.user.role === 'admin' ? '/admin' : session.user.role === 'mentor' ? '/mentor' : '/dashboard')}
              className="px-5 py-2.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              Return to My Workspace
            </button>
          </div>
        </main>
        <PublicFooter />
      </div>
    );
  }

  return <>{children}</>;
}

function RouterView() {
  const { route } = useApp();

  // Dashboard routes (authenticated, shell renders its own nav)
  if (route === '/dashboard' || route.startsWith('/dashboard/')) {
    const sub = route === '/dashboard' ? 'overview' : route.replace('/dashboard/', '');
    return (
      <RoleGate required="student">
        <StudentDashboard subRoute={sub} />
      </RoleGate>
    );
  }

  if (route === '/mentor' || route.startsWith('/mentor/')) {
    const sub = route === '/mentor' ? 'overview' : route.replace('/mentor/', '');
    return (
      <RoleGate required="mentor">
        <MentorDashboard subRoute={sub} />
      </RoleGate>
    );
  }

  if (route === '/admin' || route.startsWith('/admin/')) {
    const sub = route === '/admin' ? 'overview' : route.replace('/admin/', '');
    return (
      <RoleGate required="admin">
        <AdminDashboard subRoute={sub} />
      </RoleGate>
    );
  }

  // Public layout wrapper
  let pageContent: React.ReactNode = <LandingPage />;

  if (route === '/internship') {
    pageContent = <LandingPage isInternshipView />;
  } else if (route === '/curriculum') {
    pageContent = <CurriculumView />;
  } else if (route.startsWith('/curriculum/')) {
    pageContent = <CurriculumView moduleSlug={route.replace('/curriculum/', '')} />;
  } else if (route === '/certifications') {
    pageContent = <CertificationsView />;
  } else if (route === '/prep') {
    pageContent = <PrepHubView />;
  } else if (route === '/roadmap') {
    pageContent = <RoadmapView />;
  } else if (route === '/projects') {
    pageContent = <ProjectsView />;
  } else if (route.startsWith('/projects/')) {
    pageContent = <ProjectsView projectSlug={route.replace('/projects/', '')} />;
  } else if (route === '/resources') {
    pageContent = <ResourcesView />;
  } else if (route === '/apply') {
    pageContent = <ApplyView />;
  } else if (route === '/verify-certificate') {
    pageContent = <VerifyCertificateView />;
  } else if (route === '/login') {
    pageContent = <LoginView />;
  } else if (route === '/about' || route === '/contact') {
    pageContent = <AboutContactView />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#060A14]">
      <PublicNavbar />
      <main className="flex-1">{pageContent}</main>
      <PublicFooter />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <RouterView />
      <GlobalSearch />
      <DemoTourModal />
      <ToastContainer />
    </AppProvider>
  );
}
