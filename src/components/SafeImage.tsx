import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#DCE9F5] via-[#EBF4FC] to-emerald-50/40 dark:from-[#17233A] dark:via-[#111A2E] dark:to-emerald-950/30 border border-[#CFE0F0] dark:border-[#243552] text-slate-500 dark:text-slate-400 p-6 ${className}`}
      >
        <BookOpen className="w-7 h-7 text-[#0F5132] dark:text-emerald-400 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-center text-slate-600 dark:text-slate-300">
          {fallbackLabel || alt}
        </span>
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
};
