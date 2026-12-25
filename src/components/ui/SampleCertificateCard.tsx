import { QrCode } from 'lucide-react';

export interface RenderedCertificateProps {
  certificateId: string;
  title: string;
  subtitle: string;
  studentName: string;
  specialization: string;
  duration: string;
  dateRange: string;
  gradeLabel: string;
  issueDate: string;
  isSample?: boolean;
  organization?: string;
}

export function SampleCertificateCard({
  certificateId,
  title,
  subtitle,
  studentName,
  specialization,
  duration,
  dateRange,
  gradeLabel,
  issueDate,
  isSample = true,
  organization = 'Kodework, Visakhapatnam',
}: RenderedCertificateProps) {
  return (
    <div className="relative w-full aspect-[1.414/1] rounded-xl border-4 border-[#0E2244] bg-white p-2 sm:p-3 shadow-sm overflow-hidden select-none text-[#0E2244]">
      <div className="relative h-full w-full border border-[#B8943A] px-5 py-4 sm:px-9 sm:py-6 flex flex-col justify-between overflow-hidden">
        {isSample && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="-rotate-[24deg] text-5xl sm:text-7xl lg:text-8xl font-bold tracking-[0.22em] text-slate-200/75 uppercase">
              SAMPLE
            </span>
          </div>
        )}

        {/* Top row */}
        <div className="relative flex items-start justify-between gap-3 text-[10px] sm:text-xs">
          <div className="border border-dashed border-slate-300 px-2.5 py-1 text-slate-500 font-medium">
            Kodework
          </div>
          <div className="font-semibold text-[#0E2244] text-center">{organization}</div>
          <div className="font-mono text-slate-600 text-[9px] sm:text-[11px] tabular-nums">
            ID: {certificateId}
          </div>
        </div>

        {/* Center body */}
        <div className="relative text-center space-y-1.5 sm:space-y-2.5 my-auto py-2">
          <h3 className="font-serif text-xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-[#0E2244]">
            {title}
          </h3>
          <div className="w-16 h-0.5 bg-[#B8943A] mx-auto" />
          <p className="text-[10px] sm:text-xs text-slate-600 pt-1">
            {isSample ? 'This sample certificate is awarded to' : 'This certificate is awarded to'}
          </p>
          <p className="font-serif text-2xl sm:text-4xl font-semibold text-[#8A6D1C] leading-tight">
            {studentName}
          </p>
          <p className="text-[10px] sm:text-xs text-[#0E2244] max-w-md mx-auto leading-snug">
            {subtitle}
          </p>
          <p className="text-[9px] sm:text-[11px] text-slate-600 pt-1">
            Specialization: {specialization} · Duration: {duration}
          </p>
          <p className="text-[9px] sm:text-[11px] text-slate-600">
            {dateRange} · {gradeLabel}
          </p>
        </div>

        {/* Bottom signatories */}
        <div className="relative grid grid-cols-3 items-end gap-3 pt-2 text-[9px] sm:text-[10px] text-slate-600">
          <div className="text-center">
            <div className="border-t border-slate-400 pt-1 mx-2 sm:mx-4">
              <p className="font-semibold text-[#0E2244]">Authorized signatory</p>
              <p>Technical Director</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-9 h-9 sm:w-11 sm:h-11 border border-dashed border-slate-400 rounded flex items-center justify-center bg-slate-50/80">
              <QrCode className="w-5 h-5 sm:w-6 sm:h-6 text-slate-500" />
            </div>
            <p className="text-[8px] sm:text-[10px]">Issue date: {issueDate}</p>
          </div>
          <div className="text-center">
            <div className="border-t border-slate-400 pt-1 mx-2 sm:mx-4">
              <p className="font-semibold text-[#0E2244]">Authorized signatory</p>
              <p>Head of HR</p>
            </div>
          </div>
        </div>

        <p className="relative text-center text-[8px] sm:text-[9px] text-slate-500 pt-1">
          {isSample
            ? 'Demonstration document with a fictional student. Not an issued credential.'
            : 'Issued only after authorized administrator verification.'}
        </p>
      </div>
    </div>
  );
}
