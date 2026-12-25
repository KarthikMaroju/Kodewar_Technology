import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Download, Loader2, ShieldCheck } from 'lucide-react';
import { INDUSTRY_PROJECTS } from '../../data/projects';
import { useApp } from '../../context/AppContext';
import { AppImage } from '../ui/AppImage';
import { CodeBlock } from '../ui/CodeBlock';

const KNOWN_SKILLS = [
  'python', 'sql', 'mysql', 'numpy', 'pandas', 'scikit-learn', 'xgboost',
  'tensorflow', 'keras', 'pytorch', 'opencv', 'yolo', 'nlp', 'sentence transformers',
  'langchain', 'langgraph', 'faiss', 'chromadb', 'rag', 'fastapi', 'streamlit',
  'docker', 'git', 'github', 'pytest', 'rest api',
];

const DEMO_INVENTORY_DETECTIONS = [
  { id: 'd1', sku: 'Wireless Scanner', conf: 0.94, zone: 'Aisle A1' },
  { id: 'd2', sku: 'Wireless Scanner', conf: 0.89, zone: 'Aisle A1' },
  { id: 'd3', sku: 'Wireless Scanner', conf: 0.72, zone: 'Aisle A1' },
  { id: 'd4', sku: 'Thermal Label Roll', conf: 0.91, zone: 'Aisle B2' },
  { id: 'd5', sku: 'Thermal Label Roll', conf: 0.63, zone: 'Aisle B2' },
  { id: 'd6', sku: 'USB-C Hub', conf: 0.88, zone: 'Aisle C1' },
  { id: 'd7', sku: 'USB-C Hub', conf: 0.81, zone: 'Aisle C1' },
  { id: 'd8', sku: 'USB-C Hub', conf: 0.77, zone: 'Aisle C1' },
  { id: 'd9', sku: 'USB-C Hub', conf: 0.48, zone: 'Aisle C1' },
  { id: 'd10', sku: 'Barcode Stand', conf: 0.92, zone: 'Aisle A3' },
  { id: 'd11', sku: 'Barcode Stand', conf: 0.56, zone: 'Aisle A3' },
  { id: 'd12', sku: 'Barcode Stand', conf: 0.39, zone: 'Aisle A3' },
];

function ResumeMatcherDemo() {
  const [jd, setJd] = useState(
    'Seeking an AI Engineering Intern skilled in Python, SQL, Scikit-learn, FastAPI, LangChain, Docker, Git, and pytest to build evaluated RAG workflows.',
  );
  const [resume, setResume] = useState(
    'B.Tech CSE candidate. Projects: Built customer churn pipeline using Python, Pandas, Scikit-learn, and XGBoost. Exposed inference via FastAPI and Docker. Version control with Git and GitHub.',
  );
  const [decision, setDecision] = useState<string>('Pending Human Review');

  const analysis = useMemo(() => {
    const jdLower = jd.toLowerCase();
    const resLower = resume.toLowerCase();
    const required = KNOWN_SKILLS.filter((s) => jdLower.includes(s));
    const matched = required.filter((s) => resLower.includes(s));
    const missing = required.filter((s) => !resLower.includes(s));
    const score = required.length === 0 ? 0 : Math.round((matched.length / required.length) * 100);
    return { required, matched, missing, score };
  }, [jd, resume]);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Interactive Skill-Match Sandbox (Client-Side Demo)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compares technical skills only. Protected personal attributes are excluded; final hiring decisions stay human-reviewed.
          </p>
        </div>
        <span className="text-xs font-mono text-blue-600 dark:text-blue-400">
          {analysis.score}% Skill Overlap
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Job Description Text
          </label>
          <textarea
            rows={4}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Anonymized Resume Excerpt
          </label>
          <textarea
            rows={4}
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        <div>
          <p className="font-medium text-emerald-600 dark:text-emerald-400 mb-1">
            Matched Skills ({analysis.matched.length})
          </p>
          <p className="text-slate-700 dark:text-slate-300">
            {analysis.matched.length > 0 ? analysis.matched.join(' · ') : 'None detected'}
          </p>
        </div>
        <div>
          <p className="font-medium text-amber-600 dark:text-amber-400 mb-1">
            Missing Skills ({analysis.missing.length})
          </p>
          <p className="text-slate-700 dark:text-slate-300">
            {analysis.missing.length > 0 ? analysis.missing.join(' · ') : 'No skill gaps'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-blue-500" />
          Human review status: <strong className="text-slate-900 dark:text-white">{decision}</strong>
        </span>
        <div className="flex items-center gap-2">
          {['Advance', 'Hold', 'Request Portfolio'].map((act) => (
            <button
              key={act}
              type="button"
              onClick={() => setDecision(act)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                decision === act
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {act}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function InventoryDemo() {
  const [minConf, setMinConf] = useState(0.55);
  const [reorderLevel, setReorderLevel] = useState(3);

  const summary = useMemo(() => {
    const active = DEMO_INVENTORY_DETECTIONS.filter((d) => d.conf >= minConf);
    const skus = ['Wireless Scanner', 'Thermal Label Roll', 'USB-C Hub', 'Barcode Stand'];
    return skus.map((sku) => {
      const count = active.filter((d) => d.sku === sku).length;
      return { sku, count, lowStock: count < reorderLevel };
    });
  }, [minConf, reorderLevel]);

  const handleExportCsv = () => {
    const rows = ['SKU,DetectedCount,LowStockAlert', ...summary.map((s) => `"${s.sku}",${s.count},${s.lowStock ? 'LOW' : 'OK'}`)];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory-demo-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Inventory Threshold Simulator (Demonstration Data)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Simulated bounding-box detections illustrating precision/recall filtering — not live webcam/YOLO inference.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block text-xs text-slate-700 dark:text-slate-300">
          <div className="flex justify-between mb-1.5">
            <span>Confidence Threshold</span>
            <span className="font-mono tabular-nums font-medium">{minConf.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0.3}
            max={0.95}
            step={0.05}
            value={minConf}
            onChange={(e) => setMinConf(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>
        <label className="block text-xs text-slate-700 dark:text-slate-300">
          <div className="flex justify-between mb-1.5">
            <span>Low-Stock Reorder Limit</span>
            <span className="font-mono tabular-nums font-medium">{reorderLevel} units</span>
          </div>
          <input
            type="range"
            min={1}
            max={4}
            step={1}
            value={reorderLevel}
            onChange={(e) => setReorderLevel(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
              <th className="py-2 px-4 text-left text-xs font-medium text-slate-500">SKU</th>
              <th className="py-2 px-4 text-right text-xs font-medium text-slate-500">Counted</th>
              <th className="py-2 px-4 text-right text-xs font-medium text-slate-500">Stock State</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
            {summary.map((row) => (
              <tr key={row.sku}>
                <td className="py-2.5 px-4 text-slate-800 dark:text-slate-200">{row.sku}</td>
                <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-white">{row.count}</td>
                <td className={`py-2.5 px-4 text-right text-xs font-medium ${row.lowStock ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  {row.lowStock ? 'Low stock alert' : 'Nominal'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RagSandboxDemo() {
  const { aiConfigured } = useApp();
  const [docText, setDocText] = useState(
    'Certificate Policy: Students must maintain at least 80% attendance across the 12-week cohort (240 total hours), score at least 60/100 (≥50% project implementation, ≥5/10 viva), and submit all three AI projects before administrator approval. Distinction requires ≥80 marks, ≥8/10 viva, and no late project. Participation requires ≥60% attendance.',
  );
  const [query, setQuery] = useState('What attendance and project requirements must students satisfy for a certificate?');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    answer?: string;
    error?: string;
    chunks?: { id: string; source: string; text: string; score: number }[];
  } | null>(null);

  const runRag = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/ai/rag-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documents: [{ name: 'academy-policy.txt', content: docText }],
          query,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ error: data.error || 'Could not query RAG endpoint.', chunks: data.retrievedChunks });
      } else {
        setResult({ answer: data.answer, chunks: data.retrievedChunks });
      }
    } catch {
      setResult({ error: 'Network error reaching /api/ai/rag-query.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Cited Document RAG Sandbox
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Performs server-side chunk retrieval and Gemini synthesis via <span className="font-mono">/api/ai/rag-query</span>.
            {aiConfigured === false && ' Server reports GEMINI_API_KEY is unset; retrieval snippets still inspectable.'}
          </p>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
          Source Document Content
        </label>
        <textarea
          rows={3}
          value={docText}
          onChange={(e) => setDocText(e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ask a question grounded in the document above..."
        />
        <button
          type="button"
          disabled={loading}
          onClick={runRag}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          <span>Retrieve & Answer</span>
        </button>
      </div>

      {result && (
        <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          {result.error && (
            <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs text-amber-800 dark:text-amber-300">
              {result.error}
            </div>
          )}
          {result.answer && (
            <div className="p-4 rounded-lg border border-blue-500/30 bg-blue-500/5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
              {result.answer}
            </div>
          )}
          {result.chunks && result.chunks.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Top Retrieved Chunks
              </p>
              {result.chunks.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B] text-xs"
                >
                  <div className="flex justify-between font-mono text-slate-500 mb-1">
                    <span>{c.id}</span>
                    <span>match score: {c.score}</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300">{c.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ProjectsView({ projectSlug }: { projectSlug?: string }) {
  const { navigate, state, session, toggleProjectMilestone, submitProject } = useApp();
  const [repoInput, setRepoInput] = useState('');
  const [demoInput, setDemoInput] = useState('');
  const [notesInput, setNotesInput] = useState('');

  const studentId = session?.user.role === 'student' ? session.user.id : 'u-student-1';

  if (projectSlug) {
    const project = INDUSTRY_PROJECTS.find((p) => p.slug === projectSlug) || INDUSTRY_PROJECTS[0];
    const sub = state.projectSubmissions.find((p) => p.projectId === project.id && p.studentId === studentId);
    const doneMilestones = new Set(sub?.completedMilestoneIds || []);

    const handleProjectSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!repoInput.trim()) return;
      submitProject(project.id, repoInput.trim(), demoInput.trim(), notesInput.trim());
    };

    return (
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-10">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Project Lab</span>
          </button>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Project {project.number} · {project.difficulty} · Status: {sub?.status || 'Not started'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">{project.category}</p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {project.overview}
            </p>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Stack: {project.techStack.join(' · ')}
            </p>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[240px]">
            <AppImage src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Business Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Business Problem</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.businessProblem}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Proposed Solution</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.proposedSolution}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Industry Use Case</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.industryUseCase}</p>
          </div>
        </div>

        {/* Interactive Project Sandbox */}
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Interactive Demonstration
          </h2>
          {project.id === 'proj-1' && <ResumeMatcherDemo />}
          {project.id === 'proj-2' && <InventoryDemo />}
          {project.id === 'proj-3' && <RagSandboxDemo />}
        </section>

        {/* Architecture & Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              System Architecture
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] divide-y divide-slate-100 dark:divide-slate-800">
              {project.architectureLayers.map((l) => (
                <div key={l.layer} className="p-4 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5">
                  <span className="font-mono text-xs text-blue-600 dark:text-blue-400 w-24 shrink-0">{l.layer}</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{l.component}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{l.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Evaluation Metrics
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] divide-y divide-slate-100 dark:divide-slate-800">
              {project.evaluationMetrics.map((m) => (
                <div key={m.metric} className="p-4">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-900 dark:text-white">{m.metric}</span>
                    <span className="font-mono tabular-nums text-xs text-emerald-600 dark:text-emerald-400">{m.target}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{m.note}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white mb-2">
                Safety & Fairness Guardrails
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {project.guardrails.map((g) => (
                  <li key={g}>— {g}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Milestones & Submission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Project Milestones
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] divide-y divide-slate-100 dark:divide-slate-800">
              {project.milestones.map((ms) => {
                const done = doneMilestones.has(ms.id);
                return (
                  <button
                    key={ms.id}
                    type="button"
                    onClick={() => toggleProjectMilestone(project.id, ms.id, studentId)}
                    className="w-full p-4 flex items-start justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      {done ? (
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="w-4.5 h-4.5 text-slate-400 mt-0.5 shrink-0" />
                      )}
                      <div>
                        <p className={`text-sm font-medium ${done ? 'line-through text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                          {ms.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{ms.deliverable}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-500 shrink-0">{ms.hours}h</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Submit Project Deliverable
            </h2>
            <form
              onSubmit={handleProjectSubmit}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-3"
            >
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  required
                  value={repoInput}
                  onChange={(e) => setRepoInput(e.target.value)}
                  placeholder={sub?.repoUrl || 'https://github.com/username/project-repo'}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Deployed Demo URL (Optional)
                </label>
                <input
                  type="url"
                  value={demoInput}
                  onChange={(e) => setDemoInput(e.target.value)}
                  placeholder={sub?.demoUrl || 'https://...'}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Implementation Notes
                </label>
                <textarea
                  rows={2}
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="Summarize metrics achieved, dataset notes, or known limitations..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
              >
                Submit Project for Mentor Review
              </button>
              {sub?.mentorFeedback && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-900 dark:text-white">Latest Mentor Feedback:</strong>{' '}
                  {sub.mentorFeedback}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Source structure */}
        <CodeBlock
          title="Recommended Repository Layout"
          language="text"
          code={project.sourceStructure}
          caption={project.deploymentNotes}
        />
      </div>
    );
  }

  // Project Lab catalog
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      <div className="pb-8 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          AI Project Lab · Weeks 11–12 Capstone Track
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Three Industry AI Projects
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
          Completion of all three systems—reviewed against evaluation metrics, fairness checks, and deployment readiness—is required for internship certification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {INDUSTRY_PROJECTS.map((project) => {
          const sub = state.projectSubmissions.find((p) => p.projectId === project.id && p.studentId === studentId);
          return (
            <div
              key={project.id}
              className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#0A1120]">
                <AppImage src={project.image} alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Project {project.number} · {project.category} · {sub?.status || 'Not started'}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {project.overview}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/projects/${project.slug}`)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                >
                  <span>Open Blueprint & Interactive Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
