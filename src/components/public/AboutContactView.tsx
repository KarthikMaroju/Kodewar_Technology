import { useState } from 'react';
import { MapPin, Mail, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AppImage } from '../ui/AppImage';

const CAMPUS_IMAGE = '/src/assets/images/campus_visakhapatnam_1798204256702.jpg';

export function AboutContactView() {
  const { state, submitContactInquiry, navigate } = useApp();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContactInquiry(form);
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            About {state.branding.organization}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Building practical AI engineering talent in Visakhapatnam
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {state.branding.academyName} is a structured {state.branding.programDuration}, {state.branding.totalHours}-hour training platform designed to help engineering students, graduates, and Python developers build evaluated, deployed AI systems—without relying on inflated statistics or superficial tutorials.
          </p>
          <div className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-500" /> {state.branding.location}</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-blue-500" /> {state.branding.contactEmail}</p>
            <p className="flex items-center gap-2"><Layers className="w-4 h-4 text-blue-500" /> Configurable branding & role-based LMS architecture</p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => navigate('/apply')}
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              Apply for Next Batch
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[280px]">
          <AppImage src={CAMPUS_IMAGE} alt="Kodework technology campus" className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="max-w-2xl p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1322]">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          Send a Message
        </h2>
        {sent ? (
          <p className="mt-4 text-sm text-emerald-600 dark:text-emerald-400">
            Inquiry recorded in Demo Mode. Thank you for reaching out to {state.branding.organization}.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              required
              rows={4}
              placeholder="Your message..."
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              Submit Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
