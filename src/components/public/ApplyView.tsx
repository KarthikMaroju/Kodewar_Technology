import { useState } from 'react';
import { CheckCircle2, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApplicationRecord } from '../../types';

export function ApplyView() {
  const { state, submitApplication } = useApp();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    degree: 'B.Tech',
    branch: '',
    graduationYear: 2026,
    technicalSkills: '',
    githubUrl: '',
    linkedinUrl: '',
    resumeFileName: '',
    preferredBatchId: state.batches[1]?.id || state.batches[0]?.id || 'batch-1',
    statementOfInterest: '',
    consentAccepted: false,
  });
  const [submittedRecord, setSubmittedRecord] = useState<ApplicationRecord | null>(null);
  const [trackRef, setTrackRef] = useState('');
  const [tracked, setTracked] = useState<ApplicationRecord | null | 'not_found'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consentAccepted) return;
    const record = submitApplication({
      ...form,
      resumeFileName: form.resumeFileName || 'uploaded_resume.pdf',
    });
    setSubmittedRecord(record);
    setTrackRef(record.referenceNumber);
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const match = state.applications.find(
      (a) => a.referenceNumber.toLowerCase() === trackRef.trim().toLowerCase(),
    );
    setTracked(match || 'not_found');
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-12">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          {state.branding.organization} · {state.branding.location}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Apply for the AI Engineering Internship
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Submit your application to receive a unique reference number. Applications submitted here appear immediately in the Admin Review queue in Demo Mode.
        </p>
      </div>

      {/* Application Status Tracker */}
      <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-4">
        <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
          Track an Existing Application
        </h2>
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={trackRef}
              onChange={(e) => setTrackRef(e.target.value)}
              placeholder="Enter reference number (e.g., KW-2027-0104)"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Check Status
          </button>
        </form>
        {tracked === 'not_found' && (
          <p className="text-xs text-amber-600 dark:text-amber-400">
            No application found matching that reference number.
          </p>
        )}
        {tracked && tracked !== 'not_found' && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-700 dark:text-slate-300">
              <strong className="font-mono text-slate-900 dark:text-white">{tracked.referenceNumber}</strong> · {tracked.fullName} · Submitted {tracked.submittedAt}
            </span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              Status: {tracked.status}
            </span>
          </div>
        )}
      </div>

      {submittedRecord ? (
        <div className="p-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-4">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <h2 className="font-display text-xl font-semibold">Application Submitted</h2>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            Thank you, {submittedRecord.fullName}. Your reference number is{' '}
            <strong className="font-mono text-slate-900 dark:text-white">{submittedRecord.referenceNumber}</strong>.
            Track updates above or review it from the Administrator Applications queue.
          </p>
          <button
            type="button"
            onClick={() => setSubmittedRecord(null)}
            className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Submit Another Application
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322] space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Phone Number *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+91 ..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">College / University *</label>
              <input
                type="text"
                required
                value={form.college}
                onChange={(e) => setForm((p) => ({ ...p, college: e.target.value }))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Degree *</label>
              <select
                value={form.degree}
                onChange={(e) => setForm((p) => ({ ...p, degree: e.target.value }))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="B.Tech">B.Tech / B.E.</option>
                <option value="M.Tech">M.Tech</option>
                <option value="B.Sc">B.Sc (CS / Data)</option>
                <option value="M.Sc">M.Sc (CS / AI)</option>
                <option value="MCA">MCA</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Branch / Specialization *</label>
              <input
                type="text"
                required
                value={form.branch}
                onChange={(e) => setForm((p) => ({ ...p, branch: e.target.value }))}
                placeholder="Computer Science, AI & ML, etc."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Graduation Year *</label>
              <input
                type="number"
                required
                min={2020}
                max={2030}
                value={form.graduationYear}
                onChange={(e) => setForm((p) => ({ ...p, graduationYear: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Preferred Batch *</label>
              <select
                value={form.preferredBatchId}
                onChange={(e) => setForm((p) => ({ ...p, preferredBatchId: e.target.value }))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0C1322] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {state.batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.code} — {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">GitHub Profile URL</label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">LinkedIn Profile URL</label>
              <input
                type="url"
                value={form.linkedinUrl}
                onChange={(e) => setForm((p) => ({ ...p, linkedinUrl: e.target.value }))}
                placeholder="https://linkedin.com/in/..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Technical Skills *</label>
              <input
                type="text"
                required
                value={form.technicalSkills}
                onChange={(e) => setForm((p) => ({ ...p, technicalSkills: e.target.value }))}
                placeholder="Python, SQL, Pandas, Scikit-learn, Git..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Resume File (PDF/DOCX metadata)</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setForm((p) => ({ ...p, resumeFileName: file.name }));
                  }
                }}
                className="w-full text-xs text-slate-600 dark:text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-slate-100 dark:file:bg-slate-800 file:text-slate-700 dark:file:text-slate-200 file:text-xs file:font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Statement of Interest *</label>
            <textarea
              required
              rows={3}
              value={form.statementOfInterest}
              onChange={(e) => setForm((p) => ({ ...p, statementOfInterest: e.target.value }))}
              placeholder="Briefly describe what you want to build during the 12-week internship."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={form.consentAccepted}
              onChange={(e) => setForm((p) => ({ ...p, consentAccepted: e.target.checked }))}
              className="mt-0.5 accent-blue-600"
            />
            <span>
              I consent to storing this application information solely for internship evaluation within this platform (Demo Mode stores records locally in browser state).
            </span>
          </label>

          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
          >
            Submit Internship Application
          </button>
        </form>
      )}
    </div>
  );
}
