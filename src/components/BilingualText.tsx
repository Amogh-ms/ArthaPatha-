import React from 'react';
import type { BilingualString } from '../data/schema';
import { useLanguage } from '../utils/i18n';

interface BilingualTextProps {
  text: BilingualString;
  className?: string;
  enClassName?: string;
  knClassName?: string;
  layout?: 'stack' | 'inline';
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4';
}

/**
 * Enforces `lang="en"` and `lang="kn"` attributes on every text block,
 * applies Noto Sans Kannada at 1.8 line-height, and avoids ellipsis truncation on Kannada.
 */
export const BilingualText: React.FC<BilingualTextProps> = ({
  text,
  className = '',
  enClassName = '',
  knClassName = '',
  layout = 'stack',
  as: Tag = 'div',
}) => {
  const { lang } = useLanguage();

  if (lang === 'en') {
    return (
      <Tag lang="en" className={`${className} ${enClassName}`}>
        {text.en}
      </Tag>
    );
  }

  if (lang === 'kn') {
    return (
      <Tag lang="kn" className={`leading-[1.8] ${className} ${knClassName}`}>
        {text.kn}
      </Tag>
    );
  }

  if (layout === 'inline') {
    return (
      <Tag className={className}>
        <span lang="en" className={enClassName}>
          {text.en}
        </span>
        <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-500">
          ·
        </span>
        <span lang="kn" className={`leading-[1.8] ${knClassName || 'text-slate-600 dark:text-slate-300'}`}>
          {text.kn}
        </span>
      </Tag>
    );
  }

  return (
    <Tag className={`flex flex-col gap-1 ${className}`}>
      <span lang="en" className={enClassName}>
        {text.en}
      </span>
      <span
        lang="kn"
        className={`leading-[1.8] text-[0.94em] font-normal ${knClassName || 'text-slate-600 dark:text-slate-300'}`}
      >
        {text.kn}
      </span>
    </Tag>
  );
};
