interface BrandLogoProps {
  name: string;
  compact?: boolean;
}

export function BrandLogo({ name, compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="kw-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#kw-logo-grad)" />
        <path
          d="M11 9.5V22.5M11 16L19.5 9.5M14.5 13.5L21 22.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="21" cy="9.5" r="2" fill="#BFDBFE" />
      </svg>
      <span className="font-display font-semibold tracking-tight text-slate-900 dark:text-slate-100 text-[16px]">
        {name}
      </span>
    </span>
  );
}
