import { useState } from 'react';
import { CheckCircle2, FileText, Printer, Search, AlertTriangle, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CertificateRecord } from '../../types';
import { SampleCertificateCard } from '../ui/SampleCertificateCard';

const QUICK_IDS = [
  { id: 'KW-AI-2027-SAMPLE-001', label: 'Completion (Sample)' },
  { id: 'KW-AI-2027-SAMPLE-002', label: 'Excellence (Sample)' },
  { id: 'KW-AI-2027-SAMPLE-003', label: 'Project (Sample)' },
  { id: 'KW-AI-2027-SAMPLE-004', label: 'Participation (Sample)' },
  { id: 'KWAI-2026-DEMO-001', label: 'Demo Approved' },
  { id: 'KWAI-2026-DEMO-002', label: 'Demo Pending' },
];

export function VerifyCertificateView() {
  const { state, navigate } = useApp();
  const [certInput, setCertInput] = useState('KW-AI-2027-SAMPLE-001');
  const [showOriginalPng, setShowOriginalPng] = useState(false);
  const [searched, setSearched] = useState<CertificateRecord | null | 'not_found'>(() =>
    state.certificates.find((c) => c.certificateId === 'KW-AI-2027-SAMPLE-001') || null,
  );

  const runLookup = (id: string) => {
    setCertInput(id);
    setShowOriginalPng(false);
    const match = state.certificates.find(
      (c) => c.certificateId.toLowerCase() === id.trim().toLowerCase(),
    );
    setSearched(match || 'not_found');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(certInput);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Public Verification Registry
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Verify Internship Certificate
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Enter a certificate ID issued by {state.branding.academyName}. Select a sample or demo ID below to inspect verification output.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/certifications')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>All 12 Credential Types</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <form onSubmit={handleVerify} className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={certInput}
              onChange={(e) => setCertInput(e.target.value)}
              placeholder="KW-AI-2027-SAMPLE-001"
              className="w-full pl-9 pr-3 py-2.5 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white whitespace-nowrap"
          >
            Verify Certificate
          </button>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {QUICK_IDS.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => runLookup(q.id)}
              className={`px-2.5 py-1 rounded-md border font-mono transition-colors ${
                certInput.trim().toLowerCase() === q.id.toLowerCase()
                  ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>
      </form>

      {searched === 'not_found' && (
        <div className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5 flex items-start gap-3 text-sm text-amber-800 dark:text-amber-300">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>No certificate matching that ID was found in the registry.</span>
        </div>
      )}

      {searched && searched !== 'not_found' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-sm font-medium">
              {searched.status === 'Approved' ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
              ) : (
                <AlertTriangle className="w-4.5 h-4.5 text-amber-500" />
              )}
              <span className={searched.status === 'Approved' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                Verification Status: {searched.isSample ? 'Sample Demonstration Design' : searched.status}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {searched.sampleImageUrl && (
                <button
                  type="button"
                  onClick={() => setShowOriginalPng((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{showOriginalPng ? 'Show crisp certificate view' : 'View original uploaded PNG'}</span>
                </button>
              )}
              {searched.status === 'Approved' && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
              )}
            </div>
          </div>

          <div id="printable-certificate">
            {showOriginalPng && searched.sampleImageUrl ? (
              <img
                src={searched.sampleImageUrl}
                alt={`${searched.certificateType || 'Certificate'} for ${searched.studentName}`}
                className="w-full h-auto rounded-2xl border border-slate-300 dark:border-slate-700 bg-white"
              />
            ) : (
              <SampleCertificateCard
                certificateId={searched.certificateId}
                title={searched.certificateType || 'Certificate of Completion'}
                subtitle={`for ${searched.certificateType?.includes('Participation') ? 'taking part in' : searched.certificateType?.includes('Project') ? 'building and demonstrating' : 'successfully completing'} the ${searched.internshipTitle}`}
                studentName={searched.studentName}
                specialization={searched.specialization || 'AI Engineering'}
                duration={searched.durationLabel}
                dateRange={`Completed ${searched.completionDate}`}
                gradeLabel={searched.scoreLabel || `${searched.finalGrade} (${searched.finalScore}/100)`}
                issueDate={searched.issuedAt || 'Pending approval'}
                isSample={Boolean(searched.isSample || searched.status !== 'Approved')}
              />
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Notice: Sample credentials use fictional student names with a SAMPLE watermark and are not issued employment credentials. Official certificates are issued only after administrator verification.
          </p>
        </div>
      )}
    </div>
  );
}
