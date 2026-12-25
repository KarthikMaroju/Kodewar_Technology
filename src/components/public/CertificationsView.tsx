import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import {
  CERTIFICATE_TYPES,
  OFFICIAL_CURRICULUM_PDF_URL,
  SAMPLE_CERTIFICATE_SHOWCASE,
  SampleCertificateShowcase,
} from '../../data/officialCurriculum';
import { useApp } from '../../context/AppContext';
import { SampleCertificateCard } from '../ui/SampleCertificateCard';

export function CertificationsView() {
  const { navigate } = useApp();
  const [groupFilter, setGroupFilter] = useState<'All' | 'Core' | 'Project' | 'Skill Track'>('All');
  const [selectedSample, setSelectedSample] = useState<SampleCertificateShowcase | null>(null);
  const [showRawAttachment, setShowRawAttachment] = useState<Record<string, boolean>>({
    'KW-AI-2027-SAMPLE-001': true,
    'KW-AI-2027-SAMPLE-002': true,
    'KW-AI-2027-SAMPLE-004': false,
  });

  // Interactive Eligibility Calculator state
  const [attendancePct, setAttendancePct] = useState(84);
  const [overallMarks, setOverallMarks] = useState(82);
  const [projectMarks, setProjectMarks] = useState(20); // out of 25
  const [vivaMarks, setVivaMarks] = useState(8); // out of 10
  const [highestProjectPct, setHighestProjectPct] = useState(90);
  const [allProjectsSubmitted, setAllProjectsSubmitted] = useState(true);
  const [noLateProject, setNoLateProject] = useState(true);
  const [noConductViolation, setNoConductViolation] = useState(true);
  const [moduleScores, setModuleScores] = useState({
    M1: 82,
    M2: 78,
    M3: 80,
    M4: 74,
    M5: 76,
    M7: 85,
    M8: 79,
  });

  const eligibility = useMemo(() => {
    const pass = overallMarks >= 60 && projectMarks >= 12.5 && vivaMarks >= 5;
    const distinction = overallMarks >= 80 && vivaMarks >= 8 && noLateProject;
    const completion = pass && attendancePct >= 80 && allProjectsSubmitted && noConductViolation;
    const participation = attendancePct >= 60 && !completion;

    const awards: Record<string, { earned: boolean; reason: string }> = {
      'cert-type-1': {
        earned: completion && !distinction,
        reason: completion
          ? distinction
            ? 'Replaced by Certificate of Excellence'
            : 'All completion criteria met'
          : 'Needs pass + ≥80% attendance + 3 projects + clean conduct',
      },
      'cert-type-2': {
        earned: completion && !distinction,
        reason: 'Alternative title for AI Engineering Internship (issue only one)',
      },
      'cert-type-3': {
        earned: completion && distinction,
        reason: completion && distinction
          ? 'Eligible for Distinction'
          : 'Needs completion + ≥80 marks + ≥8/10 viva + no late project',
      },
      'cert-type-4': {
        earned: participation,
        reason: participation
          ? 'Eligible (≥60% attendance)'
          : completion
            ? 'Completion supersedes participation'
            : 'Needs at least 60% attendance',
      },
      'cert-type-5': {
        earned: allProjectsSubmitted,
        reason: allProjectsSubmitted ? 'All 4 gates accepted' : 'Submit & pass all 4 gates on a project',
      },
      'cert-type-6': {
        earned: highestProjectPct >= 90,
        reason: highestProjectPct >= 90 ? `Top project at ${highestProjectPct}%` : 'Needs ≥90% on one project',
      },
      'cert-type-7': { earned: moduleScores.M1 >= 75, reason: `M1 score: ${moduleScores.M1}% (min 75%)` },
      'cert-type-8': {
        earned: moduleScores.M2 >= 75 && moduleScores.M3 >= 75,
        reason: `M2: ${moduleScores.M2}%, M3: ${moduleScores.M3}% (min 75% each)`,
      },
      'cert-type-9': {
        earned: moduleScores.M3 >= 75 && moduleScores.M4 >= 75,
        reason: `M3: ${moduleScores.M3}%, M4: ${moduleScores.M4}% (min 75% each)`,
      },
      'cert-type-10': {
        earned: moduleScores.M4 >= 75 && moduleScores.M5 >= 75,
        reason: `M4: ${moduleScores.M4}%, M5: ${moduleScores.M5}% (min 75% each)`,
      },
      'cert-type-11': {
        earned: moduleScores.M7 >= 75 && allProjectsSubmitted,
        reason: `M7: ${moduleScores.M7}% + P3 accepted`,
      },
      'cert-type-12': {
        earned: moduleScores.M8 >= 75 && allProjectsSubmitted,
        reason: `M8: ${moduleScores.M8}% + P3 accepted`,
      },
    };
    return { pass, distinction, completion, participation, awards };
  }, [
    allProjectsSubmitted,
    attendancePct,
    highestProjectPct,
    moduleScores,
    noConductViolation,
    noLateProject,
    overallMarks,
    projectMarks,
    vivaMarks,
  ]);

  const earnedCount = Object.values(eligibility.awards).filter((a) => a.earned).length;
  const filteredTypes = CERTIFICATE_TYPES.filter(
    (t) => groupFilter === 'All' || t.group === groupFilter,
  );

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Section 22 · Official Certification Framework
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Certifications & Sample Credentials
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Kodework issues certificates only after authorized administrator approval. Each credential displays the intern name, specialization, dates, hours, grade, certificate ID, QR verification code, signatory designations, and issue date.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/verify-certificate')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Verify a Certificate ID</span>
          </button>
          <a
            href={OFFICIAL_CURRICULUM_PDF_URL}
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Curriculum PDF</span>
          </a>
        </div>
      </div>

      {/* Official Sample Certificate Gallery */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Sample Certificate Designs
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              All samples depict fictional students with a SAMPLE watermark. Click any design to inspect full size or verify its sample ID.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            4 credential templates
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SAMPLE_CERTIFICATE_SHOWCASE.map((sample) => {
            const useRaw = Boolean(sample.imageUrl && showRawAttachment[sample.certificateId]);
            return (
              <div
                key={sample.certificateId}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-5 space-y-4 flex flex-col"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                      {sample.certificateId}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-0.5">
                      {sample.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {sample.studentName} · {sample.duration} · {sample.gradeLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSample(sample)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </button>
                </div>

                <div
                  onClick={() => setSelectedSample(sample)}
                  className="cursor-pointer rounded-xl overflow-hidden transition-transform hover:scale-[1.005]"
                >
                  {useRaw && sample.imageUrl ? (
                    <img
                      src={sample.imageUrl}
                      alt={`${sample.title} sample for ${sample.studentName}`}
                      className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                    />
                  ) : (
                    <SampleCertificateCard
                      certificateId={sample.certificateId}
                      title={sample.title}
                      subtitle={sample.subtitle}
                      studentName={sample.studentName}
                      specialization={sample.specialization}
                      duration={sample.duration}
                      dateRange={sample.dateRange}
                      gradeLabel={sample.gradeLabel}
                      issueDate={sample.issueDate}
                    />
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs mt-auto">
                  <div className="flex items-center gap-3">
                    {sample.imageUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setShowRawAttachment((prev) => ({
                            ...prev,
                            [sample.certificateId]: !useRaw,
                          }))
                        }
                        className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white underline"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{useRaw ? 'Switch to crisp preview' : 'View original uploaded PNG'}</span>
                      </button>
                    )}
                    {sample.imageUrl && (
                      <a
                        href={sample.imageUrl}
                        download
                        className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PNG</span>
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/verify-certificate')}
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Verify {sample.certificateId} →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Eligibility Calculator */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Interactive Simulator
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Certificate Eligibility Calculator
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Adjust attendance, assessment marks, viva score, and module averages to preview which of the 12 credentials you qualify for under Section 13 & Section 22.
            </p>
          </div>
          <div className="text-left md:text-right shrink-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">Primary Outcome</p>
            <p className={`font-display text-xl font-bold ${
              eligibility.completion && eligibility.distinction
                ? 'text-emerald-600 dark:text-emerald-400'
                : eligibility.completion
                  ? 'text-blue-600 dark:text-blue-400'
                  : eligibility.participation
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-500 dark:text-slate-400'
            }`}>
              {eligibility.completion && eligibility.distinction
                ? 'Certificate of Excellence'
                : eligibility.completion
                  ? 'Completion Certificate'
                  : eligibility.participation
                    ? 'Participation Certificate'
                    : 'Written Record Only'}
            </p>
            <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5">
              {earnedCount} / 12 award rules satisfied
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Attendance</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">{attendancePct}%</span>
                </div>
                <input type="range" min={0} max={100} value={attendancePct} onChange={(e) => setAttendancePct(Number(e.target.value))} className="w-full accent-blue-600" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Overall Marks (/100)</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">{overallMarks}</span>
                </div>
                <input type="range" min={0} max={100} value={overallMarks} onChange={(e) => setOverallMarks(Number(e.target.value))} className="w-full accent-blue-600" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Project Implementation (/25)</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">{projectMarks}</span>
                </div>
                <input type="range" min={0} max={25} value={projectMarks} onChange={(e) => setProjectMarks(Number(e.target.value))} className="w-full accent-blue-600" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Final Technical Viva (/10)</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">{vivaMarks}</span>
                </div>
                <input type="range" min={0} max={10} value={vivaMarks} onChange={(e) => setVivaMarks(Number(e.target.value))} className="w-full accent-blue-600" />
              </div>
              <div className="sm:col-span-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Highest Single Project Score (%)</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">{highestProjectPct}%</span>
                </div>
                <input type="range" min={0} max={100} value={highestProjectPct} onChange={(e) => setHighestProjectPct(Number(e.target.value))} className="w-full accent-blue-600" />
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={allProjectsSubmitted} onChange={(e) => setAllProjectsSubmitted(e.target.checked)} className="accent-blue-600 rounded" />
                <span>All 3 projects submitted (4 gates)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={noLateProject} onChange={(e) => setNoLateProject(e.target.checked)} className="accent-blue-600 rounded" />
                <span>No late project</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={noConductViolation} onChange={(e) => setNoConductViolation(e.target.checked)} className="accent-blue-600 rounded" />
                <span>No conduct violation</span>
              </label>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Module Averages for Skill-Track Credentials (min. 75%)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(Object.keys(moduleScores) as (keyof typeof moduleScores)[]).map((m) => (
                <div key={m} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B]">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-mono font-semibold text-slate-900 dark:text-white">{m}</span>
                    <span className={`font-mono tabular-nums ${moduleScores[m] >= 75 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}`}>
                      {moduleScores[m]}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={moduleScores[m]}
                    onChange={(e) => setModuleScores((prev) => ({ ...prev, [m]: Number(e.target.value) }))}
                    className="w-full accent-blue-600"
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-slate-500 dark:text-slate-400">Pass Criteria</p>
                <p className={`font-semibold mt-0.5 ${eligibility.pass ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                  {eligibility.pass ? 'Met' : 'Not met'}
                </p>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-slate-500 dark:text-slate-400">Completion</p>
                <p className={`font-semibold mt-0.5 ${eligibility.completion ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                  {eligibility.completion ? 'Met' : 'Not met'}
                </p>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-slate-500 dark:text-slate-400">Distinction</p>
                <p className={`font-semibold mt-0.5 ${eligibility.distinction && eligibility.completion ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}`}>
                  {eligibility.distinction && eligibility.completion ? 'Met' : 'Not met'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12-Credential Matrix */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              All 12 Certificate & Credential Types
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Module score equals the average of that module&apos;s assignments, labs, and quizzes. Interns who qualify for none receive a written record of modules attended.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 self-start">
            {(['All', 'Core', 'Project', 'Skill Track'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroupFilter(g)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
                  groupFilter === g
                    ? 'bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090F1B] text-left text-xs text-slate-600 dark:text-slate-400">
                <th className="py-3 px-4 font-medium">Credential Title</th>
                <th className="py-3 px-4 font-medium">Track</th>
                <th className="py-3 px-4 font-medium">Awarded When</th>
                <th className="py-3 px-4 font-medium">Calculator Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {filteredTypes.map((cert) => {
                const status = eligibility.awards[cert.id];
                return (
                  <tr key={cert.id}>
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>{cert.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {cert.group}
                    </td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                      {cert.awardedWhen}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 text-xs">
                        {status.earned ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <span className={status.earned ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-slate-500 dark:text-slate-400'}>
                          {status.reason}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Note: The certificate demonstrates assessed portfolio completion and does not guarantee employment. Reassessment allows one resubmission or viva retake within two weeks, capped at pass level.
        </p>
      </section>

      {/* Fullscreen Lightbox */}
      {selectedSample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setSelectedSample(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${selectedSample.title}`}
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-slate-700 bg-white dark:bg-[#0C1322] p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-blue-600 dark:text-blue-400">{selectedSample.certificateId}</p>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{selectedSample.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSample(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {selectedSample.imageUrl && showRawAttachment[selectedSample.certificateId] ? (
              <img
                src={selectedSample.imageUrl}
                alt={selectedSample.title}
                className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
              />
            ) : (
              <SampleCertificateCard
                certificateId={selectedSample.certificateId}
                title={selectedSample.title}
                subtitle={selectedSample.subtitle}
                studentName={selectedSample.studentName}
                specialization={selectedSample.specialization}
                duration={selectedSample.duration}
                dateRange={selectedSample.dateRange}
                gradeLabel={selectedSample.gradeLabel}
                issueDate={selectedSample.issueDate}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
