import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Bookmark, Search, Square, Volume2, X } from 'lucide-react';
import {
  GLOSSARY_TERMS,
  GLOSSARY_CATEGORY_LABELS,
} from '../data/glossary';
import type { GlossaryCategory } from '../data/schema';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { GlossaryAudioReader } from './GlossaryAudioReader';
import { useSpeechReader } from '../hooks/useSpeechReader';
import { useLanguage } from '../utils/i18n';

interface GlossaryViewProps {
  highlightTermId: string | null;
  onClearHighlight: () => void;
  bookmarkedTermIds: string[];
  onToggleBookmark: (termId: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  highlightTermId,
  onClearHighlight,
  bookmarkedTermIds,
  onToggleBookmark,
}) => {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | 'all'>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [tab, setTab] = useState<'all' | 'core' | 'saved'>('all');
  const highlightRef = useRef<HTMLDivElement | null>(null);
  const termNodeRefs = useRef<Record<string, HTMLElement | null>>({});
  const speech = useSpeechReader();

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

  useEffect(() => {
    if (speech.playlistMode && speech.activeTermId) {
      const node = termNodeRefs.current[speech.activeTermId];
      node?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [speech.playlistMode, speech.activeTermId]);

  const coreTerms = useMemo(
    () => GLOSSARY_TERMS.filter((item) => item.isCoreTerm),
    []
  );

  const savedTerms = useMemo(
    () => GLOSSARY_TERMS.filter((item) => bookmarkedTermIds.includes(item.id)),
    [bookmarkedTermIds]
  );

  const letters = useMemo(() => {
    const set = new Set(GLOSSARY_TERMS.map((item) => item.letter));
    return Array.from(set).sort();
  }, []);

  const filteredTerms = useMemo(() => {
    const source = tab === 'core' ? coreTerms : tab === 'saved' ? savedTerms : GLOSSARY_TERMS;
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
  }, [tab, coreTerms, savedTerms, query, selectedCategory, selectedLetter]);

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
        <div className="pt-2 inline-flex items-center p-1 bg-[#DCE9F5] dark:bg-[#17233A] rounded-lg border border-[#CFE0F0] dark:border-[#243552] overflow-x-auto max-w-full">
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
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'saved'
                ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Saved ({savedTerms.length})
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

      {/* Text-to-Speech Audio Reader Widget */}
      <GlossaryAudioReader
        terms={filteredTerms}
        isSupported={speech.isSupported}
        englishVoices={speech.englishVoices}
        kannadaVoices={speech.kannadaVoices}
        hasKannadaVoice={speech.hasKannadaVoice}
        settings={speech.settings}
        onUpdateSettings={speech.updateSettings}
        status={speech.status}
        activeTerm={speech.activeTerm}
        activeLang={speech.activeLang}
        activeSegment={speech.activeSegment}
        playlistMode={speech.playlistMode}
        playlistIndex={speech.playlistIndex}
        playlistTotal={speech.playlistTotal}
        errorMessage={speech.errorMessage}
        onPlayList={speech.playList}
        onTogglePause={speech.togglePause}
        onStop={speech.stop}
        onJumpPrev={speech.jumpPrev}
        onJumpNext={speech.jumpNext}
      />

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
                  <th className="px-4 py-3 text-right w-32">Listen / Save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] text-sm">
                {filteredTerms.map((item, idx) => {
                  const isSaved = bookmarkedTermIds.includes(item.id);
                  const isSpeaking = speech.activeTermId === item.id && speech.status !== 'idle';
                  return (
                    <tr
                      key={item.id}
                      ref={(el) => {
                        termNodeRefs.current[item.id] = el;
                      }}
                      className={`transition-colors ${
                        isSpeaking
                          ? 'bg-emerald-50/90 dark:bg-emerald-950/35'
                          : 'hover:bg-[#F2F7FD]/70 dark:hover:bg-[#17233A]/70'
                      }`}
                    >
                      <td lang="en" className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {item.term.en}
                      </td>
                      <td lang="kn" className="px-4 py-3 font-medium text-[#0F5132] dark:text-emerald-400 leading-[1.8]">
                        {item.term.kn}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                        <BilingualText text={item.definition} knClassName="text-slate-500 dark:text-slate-400 text-xs" />
                      </td>
                      <td className="px-4 py-3 text-right align-top">
                        <div className="inline-flex items-center justify-end gap-1">
                          {speech.isSupported && (
                            isSpeaking ? (
                              <button
                                type="button"
                                onClick={speech.stop}
                                aria-label={`Stop reading ${item.term.en}`}
                                title="Stop audio"
                                className="p-1.5 rounded-md text-[#991B1B] dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors cursor-pointer"
                              >
                                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => speech.speakTerm(item, 'en', idx)}
                                  aria-label={`Listen to ${item.term.en} in English`}
                                  title="Listen in English"
                                  className="px-1.5 py-1 rounded text-[10px] font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552] transition-colors cursor-pointer"
                                >
                                  EN
                                </button>
                                <button
                                  type="button"
                                  onClick={() => speech.speakTerm(item, 'kn', idx)}
                                  aria-label={`Listen to ${item.term.en} in Kannada`}
                                  title="ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ"
                                  lang="kn"
                                  className="px-1.5 py-1 rounded text-[10px] font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552] transition-colors cursor-pointer"
                                >
                                  ಕ
                                </button>
                              </>
                            )
                          )}
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(item.id)}
                            aria-pressed={isSaved}
                            aria-label={isSaved ? `Remove ${item.term.en} bookmark` : `Bookmark ${item.term.en}`}
                            title={isSaved ? 'Remove bookmark' : 'Save term'}
                            className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                              isSaved
                                ? 'text-[#0F5132] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                                : 'text-slate-400 dark:text-slate-500 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552]'
                            }`}
                          >
                            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : filteredTerms.length === 0 ? (
        <div className="py-16 px-4 text-center bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl text-sm text-slate-600 dark:text-slate-300 space-y-3">
          <p>
            {tab === 'saved' && !query.trim() && selectedCategory === 'all' && selectedLetter === 'ALL'
              ? lang === 'kn'
                ? 'ಇನ್ನೂ ಯಾವುದೇ ಶಬ್ದಕೋಶ ಪದಗಳನ್ನು ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿಲ್ಲ. ಪದದ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಬುಕ್‌ಮಾರ್ಕ್ ಐಕಾನ್ ಒತ್ತಿ.'
                : 'No glossary terms bookmarked yet. Click the bookmark icon on any term card or table row to save it here.'
              : `No glossary terms found matching “${query}”.`}
          </p>
          {tab === 'saved' && (
            <button
              type="button"
              onClick={() => {
                setTab('all');
                setQuery('');
                setSelectedCategory('all');
                setSelectedLetter('ALL');
              }}
              className="text-sm font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Browse all {GLOSSARY_TERMS.length} terms
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((item, idx) => {
            const isHighlighted = highlightTermId === item.id;
            const isSaved = bookmarkedTermIds.includes(item.id);
            const isSpeaking = speech.activeTermId === item.id && speech.status !== 'idle';
            return (
              <div
                key={item.id}
                ref={(el) => {
                  termNodeRefs.current[item.id] = el;
                  if (isHighlighted) highlightRef.current = el;
                }}
                className={`p-5 rounded-xl border transition-colors ${
                  isSpeaking
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/45 border-[#0F5132] dark:border-emerald-400 ring-1 ring-[#0F5132]/20 dark:ring-emerald-400/30'
                    : isHighlighted
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-[#0F5132] dark:border-emerald-500'
                    : 'bg-white dark:bg-[#111A2E] border-[#CFE0F0] dark:border-[#243552]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {GLOSSARY_CATEGORY_LABELS[item.category].en}
                    {item.isCoreTerm && ' · Core term'}
                  </div>
                  <div className="flex items-center gap-1">
                    {speech.isSupported && (
                      isSpeaking ? (
                        <button
                          type="button"
                          onClick={speech.stop}
                          aria-label={`Stop reading ${item.term.en}`}
                          title="Stop reading"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-[#991B1B] dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors cursor-pointer"
                        >
                          <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                          <span>{speech.activeLang === 'kn' ? 'ಕನ್ನಡ' : 'EN'}</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => speech.speakTerm(item, undefined, idx)}
                            aria-label={`Listen to ${item.term.en} using current audio language`}
                            title={
                              speech.settings.langChoice === 'both'
                                ? 'Listen EN → ಕನ್ನಡ'
                                : speech.settings.langChoice === 'kn'
                                ? 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ'
                                : 'Listen in English'
                            }
                            className="p-1 rounded-md text-slate-400 dark:text-slate-500 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552] transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speech.speakTerm(item, 'en', idx)}
                            aria-label={`Listen to ${item.term.en} in English`}
                            title="Listen in English"
                            className="px-1.5 py-0.5 rounded text-[10px] font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552] transition-colors cursor-pointer"
                          >
                            EN
                          </button>
                          <button
                            type="button"
                            onClick={() => speech.speakTerm(item, 'kn', idx)}
                            aria-label={`Listen to ${item.term.en} in Kannada`}
                            title="ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ"
                            lang="kn"
                            className="px-1.5 py-0.5 rounded text-[10px] font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552] transition-colors cursor-pointer"
                          >
                            ಕನ್ನಡ
                          </button>
                        </>
                      )
                    )}
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500 pl-1">{item.letter}</span>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${item.term.en} bookmark` : `Bookmark ${item.term.en}`}
                      title={isSaved ? 'Remove bookmark' : 'Save term to bookmarks'}
                      className={`p-1 rounded-md transition-colors cursor-pointer ${
                        isSaved
                          ? 'text-[#0F5132] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                          : 'text-slate-400 dark:text-slate-500 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                    </button>
                  </div>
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
