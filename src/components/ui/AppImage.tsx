import { useState } from 'react';
import { Layers } from 'lucide-react';

interface AppImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function AppImage({ src, alt, className = '' }: AppImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 via-slate-100 to-blue-50 dark:from-[#0C1322] dark:via-[#111B30] dark:to-[#172542] text-slate-500 dark:text-slate-400 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 mb-2 text-blue-500/80" />
        <span className="text-xs font-medium text-center max-w-[200px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
