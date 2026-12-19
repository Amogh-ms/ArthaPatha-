import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import {
  GLOSSARY_TERMS,
  GLOSSARY_CATEGORY_LABELS,
} from '../data/glossary';
import type { GlossaryCategory } from '../data/schema';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { useLanguage } from '../utils/i18n';

interface GlossaryViewProps {
  highlightTermId: string | null;
  onClearHighlight: () => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  highlightTermId,
  onClearHighlight,
}) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | 'all'>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [tab, setTab] = useState<'all' | 'core'>('all');
  const highlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (highlightTermId) {
      setTab('all');
      setSelectedCategory('all');
      setSelectedLetter('ALL');
      setQuery('');
      setTimeout(() => {
        highlightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [highlightTermId]);

  const coreTerms = useMemo(
    () => GLOSSARY_TERMS.filter((item) => item.isCoreTerm),
    []
  );

  const letters = useMemo(() => {
    const set = new Set(GLOSSARY_TERMS.map((item) => item.letter));
    return Array.from(set).sort();
  }, []);

  const filteredTerms = useMemo(() => {
    const source = tab === 'core' ? coreTerms : GLOSSARY_TERMS;
    const q = query.trim().toLowerCase();
    return source.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedLetter !== 'ALL' && item.letter !== selectedLetter) return false;
      if (!q) return true;
      return (
        item.term.en.toLowerCase().includes(q) ||
        item.term.kn.toLowerCase().includes(q) ||
        item.definition.en.toLowerCase().includes(q) ||
        item.definition.kn.toLowerCase().includes(q)
      );
    });
  }, [tab, coreTerms, query, selectedCategory, selectedLetter]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-3 border-b border-[#CFE0F0] dark:border-[#243552] pb-6">
        <div className="text-xs font-medium text-[#0F5132] dark:text-emerald-400">
          {GLOSSARY_TERMS.length} Bilingual Terms · {coreTerms.length} Core Reference Pairs
        </div>
        <h1
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-50"
        >
          <BilingualText text={UI.navGlossary} layout="inline" as="span" knClassName="text-2xl text-slate-500 dark:text-slate-400 font-normal" />
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
          Search Indian share-market terminology in English or Kannada. Core terms keep consistent Kannada vocabulary across every lesson and calculator.
        </p>

        {/* View Mode Switch */}
        <div className="pt-2 inline-flex items-center p-1 bg-[#DCE9F5] dark:bg-[#17233A] rounded-lg border border-[#CFE0F0] dark:border-[#243552]">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'all'
                ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Terms ({GLOSSARY_TERMS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('core')}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'core'
                ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Core EN → KN Table ({coreTerms.length})
          </button>
        </div>
      </header>

      {/* Search & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              role="searchbox"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (highlightTermId) onClearHighlight();
              }}
              placeholder={t(UI.searchPlaceholder)}
              className="w-full pl-9 pr-9 py-2.5 text-sm bg-white dark:bg-[#111A2E] border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as GlossaryCategory | 'all')}
            aria-label="Filter by category"
            className="px-3.5 py-2.5 text-sm bg-white dark:bg-[#111A2E] border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg text-slate-800 dark:text-slate-100 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
          >
            <option value="all">All Categories</option>
            {Object.entries(GLOSSARY_CATEGORY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label.en} ({label.kn})
              </option>
            ))}
          </select>
        </div>

        {/* Letter Jump Bar */}
        {tab === 'all' && (
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setSelectedLetter('ALL')}
              className={`px-2.5 h-8 rounded text-xs font-medium border cursor-pointer transition-colors ${
                selectedLetter === 'ALL'
                  ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                  : 'bg-white dark:bg-[#111A2E] text-slate-700 dark:text-slate-200 border-[#CFE0F0] dark:border-[#243552] hover:border-[#8AB4D8] dark:hover:border-slate-500'
              }`}
            >
              {t(UI.allLetters)}
            </button>
            {letters.map((ltr) => (
              <button
                key={ltr}
                type="button"
                onClick={() => setSelectedLetter(ltr)}
                className={`w-8 h-8 rounded text-xs font-mono font-medium border cursor-pointer transition-colors ${
                  selectedLetter === ltr
                    ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                    : 'bg-white dark:bg-[#111A2E] text-slate-700 dark:text-slate-200 border-[#CFE0F0] dark:border-[#243552] hover:border-[#8AB4D8] dark:hover:border-slate-500'
                }`}
              >
                {ltr}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Display */}
      {tab === 'core' ? (
        <div className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex items-center justify-between gap-2">
            <BilingualText text={UI.coreTermsTitle} className="text-xs font-semibold text-slate-900 dark:text-slate-100" layout="inline" knClassName="text-slate-500 dark:text-slate-400 font-normal" />
            <span className="text-xs text-slate-500 dark:text-slate-400">Consistent baseline vocabulary</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <th className="px-4 py-3">English Term</th>
                  <th className="px-4 py-3">ಕನ್ನಡ ಪದ (Kannada)</th>
                  <th className="px-4 py-3">Plain Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] text-sm">
                {filteredTerms.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F2F7FD]/70 dark:hover:bg-[#17233A]/70">
                    <td lang="en" className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {item.term.en}
                    </td>
                    <td lang="kn" className="px-4 py-3 font-medium text-[#0F5132] dark:text-emerald-400 leading-[1.8]">
                      {item.term.kn}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                      <BilingualText text={item.definition} knClassName="text-slate-500 dark:text-slate-400 text-xs" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : filteredTerms.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl text-sm text-slate-600 dark:text-slate-300">
          No glossary terms found matching “{query}”.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((item) => {
            const isHighlighted = highlightTermId === item.id;
            return (
              <div
                key={item.id}
                ref={isHighlighted ? highlightRef : null}
                className={`p-5 rounded-xl border transition-colors ${
                  isHighlighted
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-[#0F5132] dark:border-emerald-500'
                    : 'bg-white dark:bg-[#111A2E] border-[#CFE0F0] dark:border-[#243552]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {GLOSSARY_CATEGORY_LABELS[item.category].en}
                    {item.isCoreTerm && ' · Core term'}
                  </div>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500">{item.letter}</span>
                </div>
                <BilingualText
                  text={item.term}
                  className="text-base font-semibold text-slate-900 dark:text-slate-100"
                  knClassName="text-[15px] text-[#0F5132] dark:text-emerald-400 font-medium"
                />
                <BilingualText
                  text={item.definition}
                  className="mt-2.5 text-sm text-slate-700 dark:text-slate-300"
                  knClassName="text-xs text-slate-600 dark:text-slate-400"
                />
                <div className="mt-3 pt-2.5 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-0.5">Example</div>
                  <BilingualText
                    text={item.example}
                    className="text-xs text-slate-600 dark:text-slate-300"
                    knClassName="text-xs text-slate-500 dark:text-slate-400"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
