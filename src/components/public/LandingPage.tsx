import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Play,
  Search,
  Moon,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CURRICULUM_MODULES, ROADMAP_WEEKS } from '../../data/curriculum';
import { INDUSTRY_PROJECTS } from '../../data/projects';
import { AppImage } from '../ui/AppImage';

const HERO_IMAGE = '/src/assets/images/hero_neural_architecture_1798204248820.jpg';
const CAMPUS_IMAGE = '/src/assets/images/campus_visakhapatnam_1798204256702.jpg';

const OVERVIEW_ITEMS = [
  { value: '12 Weeks', label: 'Structured training duration' },
  { value: '240 Hours', label: 'Total learning (20 hrs/week)' },
  { value: '3 Projects', label: 'Industry AI capstone systems' },
  { value: '9 Modules', label: 'Core technical curriculum tracks' },
  { value: '70%', label: 'Practical lab & build time' },
  { value: '30%', label: 'Core theoretical instruction' },
];

const EVALUATION_RUBRIC = [
  { criterion: 'Attendance (session record)', marks: 5 },
  { criterion: 'Technical knowledge (quizzes)', marks: 10 },
  { criterion: 'Practical lab performance', marks: 10 },
  { criterion: 'Weekly assignments', marks: 10 },
  { criterion: 'Coding standards', marks: 5 },
  { criterion: 'GitHub activity (meaningful PRs/commits)', marks: 5 },
  { criterion: 'Project implementation (P1=8, P2=7, P3=10)', marks: 25 },
  { criterion: 'Model performance & error analysis', marks: 8 },
  { criterion: 'Communication', marks: 4 },
  { criterion: 'Teamwork', marks: 3 },
  { criterion: 'Project presentation (final demo)', marks: 5 },
  { criterion: 'Final technical viva', marks: 10 },
];

const STACK_GROUPS = [
  { title: 'Languages & Data', items: 'Python · SQL · MySQL · NumPy · Pandas · Matplotlib · Seaborn' },
  { title: 'Machine Learning & DL', items: 'Scikit-learn · XGBoost · TensorFlow · Keras · PyTorch' },
  { title: 'Vision & NLP', items: 'OpenCV · YOLO · Hugging Face · Sentence Transformers' },
  { title: 'Generative & Agentic AI', items: 'Gemini API · LangChain · LangGraph · FAISS · ChromaDB' },
  { title: 'Deployment & MLOps', items: 'FastAPI · Streamlit · Docker · Git · GitHub Actions' },
];

const FAQS = [
  {
    q: 'What is the daily and weekly schedule during the 12-week internship?',
    a: 'The program totals 240 training hours: 20 hours per week structured as 4 hours daily from Monday to Friday. Roughly 30% covers conceptual theory and 70% focuses on practical coding, labs, and capstone builds.',
  },
  {
    q: 'Who is eligible to apply for Kodework AI Academy?',
    a: 'Engineering, Computer Science, AI/ML students, fresh graduates, and Python developers who want structured industry training across machine learning, computer vision, NLP, RAG, agentic AI, and deployment.',
  },
  {
    q: 'Are there placement guarantees or invented statistics on this platform?',
    a: 'No. We publish only verified program parameters (12 weeks, 240 hours, 9 modules, 3 capstone projects, and the 100-mark evaluation rubric) and clearly label all demonstration LMS records as Demo Mode.',
  },
  {
    q: 'How are internship completion certificates approved?',
    a: 'Completion requires ≥60 marks overall (≥50% in project implementation, ≥5/10 in viva), ≥80% attendance, all three projects submitted, and clean conduct. Distinction requires ≥80 marks, ≥8/10 in viva, and no late project. Participation awards require ≥60% attendance. All credentials are issued only after authorized admin approval.',
  },
  {
    q: 'How does the AI Learning Assistant work in preview mode?',
    a: 'Requests run through a secure server-side endpoint powered by the Gemini API. When no API key is configured on the server, the UI clearly notifies you instead of simulating AI responses.',
  },
];

export function LandingPage({ isInternshipView = false }: { isInternshipView?: boolean }) {
  const { navigate, state, setDemoTourOpen, setSearchOpen, theme, toggleTheme, submitContactInquiry } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;
    submitContactInquiry(contactForm);
    setContactSubmitted(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-slate-50 dark:bg-[#060A14]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
          {/* Subtle Utility Row below Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10 text-xs text-slate-600 dark:text-slate-400">
            <span>
              {state.branding.organization} · {state.branding.location} · {state.branding.tagline}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search (Ctrl+K)</span>
              </button>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Toggle color theme"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <button
                type="button"
                onClick={() => navigate('/verify-certificate')}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Verify Certificate
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-4">
                {isInternshipView ? 'Internship Program Specification' : state.branding.subtitle}
              </p>
              <h1 className="font-display font-bold tracking-tight text-slate-900 dark:text-white text-[clamp(2.35rem,4.3vw,3.75rem)] leading-[1.06] text-balance">
                {isInternshipView
                  ? 'Structured 12-Week AI Engineering Training'
                  : 'Build Your Career in AI Engineering'}
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                Master Artificial Intelligence, Machine Learning, Deep Learning, Generative AI and Agentic AI through an industry-oriented internship program with hands-on projects and expert mentorship.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/curriculum')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore AI Projects</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDemoTourOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Start Demo</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/90 bg-[#070D1A]">
                <AppImage
                  src={HERO_IMAGE}
                  alt="Abstract architectural visualization of a neural network"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060A14]/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div className="text-xs text-slate-200 leading-relaxed">
                    <p className="font-medium text-white">Python to Deployed Agentic AI</p>
                    <p className="text-slate-300">Mon–Fri · 4 hours/day · Mentor-reviewed GitHub deliverables</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/apply')}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/20 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Apply for Internship</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Program Overview 6-item strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-5 pt-8 border-t border-slate-200 dark:border-slate-800/80">
            {OVERVIEW_ITEMS.map((item) => (
              <div key={item.value}>
                <p className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose & Learning Methodology */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-b border-slate-200 dark:border-slate-800/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance">
              Engineered like a real AI product team
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Instead of passive slide decks, every week pairs focused concept instruction with tested repositories, evaluation metrics, fairness audits, and mentor code reviews.
            </p>
            <div className="mt-8 space-y-5">
              <div>
                <div className="flex items-baseline justify-between text-sm mb-2">
                  <span className="font-medium text-slate-900 dark:text-slate-100">Practical Labs & Capstone Projects</span>
                  <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">70% · 168 hrs</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full w-[70%] bg-blue-600 rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline justify-between text-sm mb-2">
                  <span className="font-medium text-slate-900 dark:text-slate-100">Core Conceptual Theory</span>
                  <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400">30% · 72 hrs</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full w-[30%] bg-indigo-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {[
              { n: '01', title: 'Production Code Standards', body: 'Type-annotated Python, modular packages, Git pull requests, pytest suites, and Dockerized FastAPI services from Week 1.' },
              { n: '02', title: 'Rigorous Model Evaluation', body: 'Cross-validation, leakage checks, precision/recall/mAP, RAG faithfulness scoring, and error-analysis writeups.' },
              { n: '03', title: 'Responsible AI Guardrails', body: 'Fairness checks excluding protected attributes in hiring NLP, strict citation grounding, and human approval for agent actions.' },
              { n: '04', title: 'Dedicated Mentor & Admin Portals', body: 'Role-based workflows for assignment submission, attendance tracking, 100-mark rubric grading, and verified certificates.' },
            ].map((item) => (
              <div key={item.n} className="pt-5 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400">{item.n}.</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum & Technology Stack */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-b border-slate-200 dark:border-slate-800/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Nine core modules, 240 total hours
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              192 hours of core technical modules, 42 hours of three industry projects, and 6 hours of final demonstrations and viva.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/curriculum')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>View full syllabus</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CURRICULUM_MODULES.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => navigate(`/curriculum/${mod.slug}`)}
              className="group text-left p-5 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0C1322] hover:border-blue-500/50 transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span className="font-mono">Module {mod.number}</span>
                <span className="font-mono tabular-nums">{mod.durationHours} hrs · {mod.difficulty}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {mod.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                {mod.overview}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800/70">
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-6">
            Technology stack covered
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {STACK_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{group.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Featured AI Projects */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-b border-slate-200 dark:border-slate-800/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Three industry AI projects
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Complete architecture blueprints, datasets, evaluation metrics, guardrails, and interactive sandboxes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open AI Project Lab</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {INDUSTRY_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0C1322] overflow-hidden hover:border-blue-500/50 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#0A1120]">
                <AppImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Project {project.number} · {project.category} · {project.difficulty}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {project.overview}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[180px]">
                    {project.techStack.slice(0, 3).join(', ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${project.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12-Week Roadmap Preview + Evaluation Rubric */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-b border-slate-200 dark:border-slate-800/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                  12-week roadmap
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  20 hours per week · Monday to Friday
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/roadmap')}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Expand all weeks
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800/80 border-y border-slate-200 dark:border-slate-800/80">
              {ROADMAP_WEEKS.map((w) => (
                <button
                  key={w.week}
                  type="button"
                  onClick={() => navigate('/roadmap')}
                  className="w-full py-3 flex items-center justify-between gap-4 text-left hover:bg-slate-100/70 dark:hover:bg-slate-800/30 px-2 -mx-2 rounded-md transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 w-16 shrink-0">
                      Week {w.week}
                    </span>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {w.title}
                    </span>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {w.estimatedHours} hrs
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Assessment & 100-mark rubric
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-6">
              Pass: ≥60 marks, ≥50% projects, ≥5/10 viva. Completion adds ≥80% attendance and all 3 projects submitted.
            </p>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                    <th className="py-2.5 px-4 text-left font-medium text-xs text-slate-600 dark:text-slate-400">Evaluation Criterion</th>
                    <th className="py-2.5 px-4 text-right font-medium text-xs text-slate-600 dark:text-slate-400">Max Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {EVALUATION_RUBRIC.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-2 px-4 text-slate-700 dark:text-slate-300">{row.criterion}</td>
                      <td className="py-2 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                        {row.marks}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 dark:bg-[#090F1B] font-semibold">
                    <td className="py-2.5 px-4 text-slate-900 dark:text-white">Total</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-blue-600 dark:text-blue-400">100</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Distinction: ≥80 marks, ≥8/10 viva, and no late project. Participation: ≥60% attendance.
            </p>
          </div>
        </div>
      </section>

      {/* Official Certifications Preview Band */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 border-b border-slate-200 dark:border-slate-800/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Verified Credentials · 12 Award Types
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Certificates &amp; Skill-Track Awards
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Preview sample designs for Completion, Excellence, AI Project Completion, and Participation — plus six specialized skill-track credentials.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/certifications')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
            >
              <span>Explore Certifications</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-4 space-y-3">
            <img
              src="/assets/aistudio/Certificate_of_Completion_1704aa5f.png"
              alt="Sample Certificate of Completion"
              className="w-full h-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white"
            />
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-900 dark:text-white">Certificate of Completion (Sample)</span>
              <span className="font-mono text-slate-500">KW-AI-2027-SAMPLE-001</span>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-4 space-y-3">
            <img
              src="/assets/aistudio/Certificate_of_Excellence_b0139cab.png"
              alt="Sample Certificate of Excellence"
              className="w-full h-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white"
            />
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-900 dark:text-white">Certificate of Excellence (Sample)</span>
              <span className="font-mono text-slate-500">KW-AI-2027-SAMPLE-002</span>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span>Sample designs show fictional students with a SAMPLE watermark. Certificates do not guarantee employment.</span>
          <a
            href="/assets/aistudio/Kodework_AI_Engineering_Internship_Curriculum_a4980700.pdf"
            download
            className="font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
          >
            Download Official Curriculum PDF (18 pp) →
          </a>
        </div>
      </section>

      {/* Career Pathways & Campus Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-b border-slate-200 dark:border-slate-800/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[280px]">
            <AppImage
              src={CAMPUS_IMAGE}
              alt="Modern technology office campus at twilight in Visakhapatnam"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              About {state.branding.organization} · {state.branding.location}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Preparing aspiring engineers for applied AI roles
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Graduates of the program develop practical portfolio evidence targeting entry-level roles such as:
            </p>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-800 dark:text-slate-200">
              {[
                'Junior AI Engineer',
                'Machine Learning Engineer',
                'Python Backend Developer',
                'Data Analyst / SQL Engineer',
                'Computer Vision Developer',
                'LLM / RAG Application Engineer',
              ].map((role) => (
                <div key={role} className="py-1.5 border-b border-slate-200 dark:border-slate-800">
                  {role}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & Contact */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white mb-6">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {FAQS.map((faq, idx) => (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left"
                    aria-expanded={openFaq === idx}
                  >
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
              <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                Contact the Academy Team
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Questions about upcoming cohorts or university collaborations in Visakhapatnam?
              </p>
              {contactSubmitted ? (
                <div className="mt-6 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-700 dark:text-emerald-300">
                  Your message has been logged in Demo Mode. You can also submit a full internship application anytime.
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="block mt-2 text-xs font-semibold underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContact} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                        className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="you@example.edu"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm((p) => ({ ...p, subject: e.target.value }))}
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Cohort schedule, mentorship, or curriculum inquiry"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={contactForm.message}
                      onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Share your question..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
