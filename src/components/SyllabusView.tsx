import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, ExternalLink, Search } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { GLOSSARY_TERMS } from '../data/glossary';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../utils/i18n';
import type { ProgressState } from '../hooks/useProgress';

interface SyllabusViewProps {
  progress: ProgressState;
  onOpenLesson: (letter: string) => void;
  onOpenSimulator: () => void;
  onOpenGlossary: () => void;
}

type SyllabusFilter = 'all' | 'complete' | 'overview' | 'done';

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  progress,
  onOpenLesson,
  onOpenSimulator,
  onOpenGlossary,
}) => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<SyllabusFilter>('all');
  const [query, setQuery] = useState('');

  const completeCount = useMemo(
    () => LESSONS.filter((l) => l.status === 'complete').length,
    []
  );
  const overviewCount = LESSONS.length - completeCount;
  const quizPassedCount = Object.values(progress.quizScores).filter(
    (s) => s.best >= Math.ceil(s.total * 0.5)
  ).length;

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LESSONS.filter((lesson) => {
      if (filter === 'complete' && lesson.status !== 'complete') return false;
      if (filter === 'overview' && lesson.status !== 'overview') return false;
      if (filter === 'done' && !progress.completedLessons.includes(lesson.letter)) return false;
      if (!q) return true;
      return (
        lesson.letter.toLowerCase() === q ||
        lesson.title.en.toLowerCase().includes(q) ||
        lesson.title.kn.toLowerCase().includes(q) ||
        lesson.subtitle.en.toLowerCase().includes(q) ||
        lesson.subtitle.kn.toLowerCase().includes(q)
      );
    });
  }, [filter, query, progress.completedLessons]);

  const progressPct = Math.round((progress.completedLessons.length / LESSONS.length) * 100);

  return (
    <div className="space-y-16">
      {/* Editorial 2-Column Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="text-xs font-medium text-[#0F5132]">
            <BilingualText text={UI.heroKicker} layout="inline" as="span" knClassName="text-slate-600" />
          </div>

          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.14]"
          >
            {lang === 'kn' ? (
              <span lang="kn" className="leading-[1.5]">
                {UI.heroTitle.kn}
              </span>
            ) : (
              <>
                <span lang="en">{UI.heroTitle.en}</span>
                {lang === 'both' && (
                  <span
                    lang="kn"
                    className="block mt-3 text-xl sm:text-2xl font-medium text-slate-600 leading-[1.75]"
                  >
                    {UI.heroTitle.kn}
                  </span>
                )}
              </>
            )}
          </h1>

          <BilingualText
            text={UI.heroSubtitle}
            className="text-base text-slate-600 leading-relaxed max-w-2xl"
            knClassName="text-sm text-slate-500"
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenLesson('A')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t(UI.heroCtaPrimary)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenSimulator}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t(UI.heroCtaSecondary)}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-white">
            <SafeImage
              src="/src/assets/images/hero_arthapatha_editorial_1797706635248.jpg"
              alt="Minimalist editorial study desk with blank notebook and fountain pen"
              className="w-full h-full object-cover"
              fallbackLabel="ArthaPatha — Indian Share Market Study Guide"
            />
          </div>
        </div>
      </section>

      {/* Full-width 4-Column Curriculum Summary Strip */}
      <section
        aria-label="Curriculum overview"
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 bg-white"
      >
        <div className="p-5 sm:p-6 border-b lg:border-b-0 border-r border-slate-200">
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
            {LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            A–Z Modules · {completeCount} Complete, {overviewCount} Overview
          </div>
        </div>
        <div className="p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-200">
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
            {progress.completedLessons.length}/{LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            Modules Read ({progressPct}%)
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenGlossary}
          className="text-left p-5 sm:p-6 border-r border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
            {GLOSSARY_TERMS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            Verified EN ↔ KN Glossary Terms
          </div>
        </button>
        <div className="p-5 sm:p-6">
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
            {quizPassedCount}/{LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            Quizzes Passed · Saved Locally
          </div>
        </div>
      </section>

      {/* A–Z Letter Quick Jump + Honest Status Legend */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-2xl sm:text-3xl font-semibold text-slate-900"
            >
              A–Z Syllabus Directory
            </h2>
            <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2">
              <span>{completeCount} complete flagship lessons (A, B, C)</span>
              <span aria-hidden="true">·</span>
              <span>{overviewCount} core draft overviews (D–Z, awaiting native review)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Interactive Search */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(UI.searchPlaceholder)}
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#0F5132] focus:outline-none"
              />
            </div>

            {/* Interactive Segmented Filter */}
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 overflow-x-auto">
              {(
                [
                  ['all', `All (${LESSONS.length})`],
                  ['complete', `Complete (${completeCount})`],
                  ['overview', `Draft (${overviewCount})`],
                  ['done', `Read (${progress.completedLessons.length})`],
                ] as [SyllabusFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === key
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Compact A–Z Jump Strip */}
        <div className="flex flex-wrap gap-1.5" aria-label="Jump to letter module">
          {LESSONS.map((lesson) => {
            const isRead = progress.completedLessons.includes(lesson.letter);
            const isComplete = lesson.status === 'complete';
            return (
              <button
                key={lesson.letter}
                type="button"
                onClick={() => onOpenLesson(lesson.letter)}
                title={`${lesson.letter}: ${lesson.title.en}`}
                className={`w-9 h-9 rounded-md text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  isRead
                    ? 'bg-[#0F5132] text-white border-[#0F5132]'
                    : isComplete
                    ? 'bg-emerald-50 text-[#0F5132] border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {lesson.letter}
              </button>
            );
          })}
        </div>

        {/* Zero-Pill Editorial Module Grid */}
        {filteredLessons.length === 0 ? (
          <div className="py-16 text-center bg-white border border-slate-200 rounded-xl">
            <p className="text-sm text-slate-600">No modules match your search filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="mt-3 text-sm font-medium text-[#0F5132] hover:underline cursor-pointer"
            >
              Show all 26 modules
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {filteredLessons.map((lesson) => {
              const isRead = progress.completedLessons.includes(lesson.letter);
              const qScore = progress.quizScores[lesson.letter];
              return (
                <button
                  key={lesson.letter}
                  type="button"
                  onClick={() => onOpenLesson(lesson.letter)}
                  className="group text-left bg-white hover:bg-slate-50/90 p-6 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        style={{ fontFamily: 'var(--font-display)' }}
                        className="text-3xl font-semibold text-[#0F5132] leading-none tabular-nums"
                      >
                        {lesson.letter}
                      </span>
                      <div className="text-xs text-slate-500 flex items-center gap-1.5 whitespace-nowrap">
                        <span>{lesson.status === 'complete' ? 'Complete' : 'Draft overview'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{lesson.readMinutes} min</span>
                      </div>
                    </div>

                    <BilingualText
                      text={lesson.title}
                      className="text-base font-semibold text-slate-900 group-hover:text-[#0F5132] transition-colors"
                      knClassName="text-sm text-slate-600 font-normal"
                    />

                    <p
                      lang={lang === 'kn' ? 'kn' : 'en'}
                      className={`text-xs text-slate-500 ${lang === 'kn' ? 'leading-[1.8]' : 'leading-relaxed'}`}
                    >
                      {lang === 'kn' ? lesson.subtitle.kn : lesson.subtitle.en}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      {isRead ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#0F5132]">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Read</span>
                        </span>
                      ) : (
                        <span className="capitalize">{lesson.level}</span>
                      )}
                      {qScore && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            Quiz {qScore.best}/{qScore.total}
                          </span>
                        </>
                      )}
                    </div>
                    <span className="font-medium text-slate-700 group-hover:text-[#0F5132] inline-flex items-center gap-1">
                      Open <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Direct Access to SEBI, NSE & Zerodha Varsity */}
      <section className="space-y-5 pt-6 border-t border-slate-200">
        <div className="space-y-1">
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-2xl font-semibold text-slate-900"
          >
            <BilingualText
              text={{ en: 'Official Market & Free Study Portals', kn: 'ಅಧಿಕೃತ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಉಚಿತ ಅಧ್ಯಯನ ವೇದಿಕೆಗಳು' }}
              layout="inline"
              as="span"
              knClassName="text-base text-slate-500 font-normal"
            />
          </h2>
          <p className="text-xs text-slate-600">
            Jump directly to primary Indian regulators, exchanges, and free structured learning modules. External sites open in a new tab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              category: 'Regulator & Investor Protection',
              title: { en: 'SEBI Investor Education', kn: 'SEBI ಹೂಡಿಕೆದಾರರ ಶಿಕ್ಷಣ' },
              desc: {
                en: 'Verify registered brokers/advisors, read official booklets, and file grievances on SCORES.',
                kn: 'ನೋಂದಾಯಿತ ಬ್ರೋಕರ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಅಧಿಕೃತ ಪುಸ್ತಕಗಳನ್ನು ಓದಿ ಮತ್ತು SCORES ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ.',
              },
              links: [
                { label: 'SEBI Investor Portal', url: 'https://investor.sebi.gov.in' },
                { label: 'SEBI Main Website', url: 'https://www.sebi.gov.in' },
                { label: 'SCORES Complaints', url: 'https://scores.sebi.gov.in' },
              ],
            },
            {
              category: 'Exchange & Market Education',
              title: { en: 'NSE India & Learning', kn: 'NSE ಭಾರತ ಮತ್ತು ಕಲಿಕೆ' },
              desc: {
                en: 'Official index methodology, corporate announcements, circuit rules, and free beginner courses.',
                kn: 'ಅಧಿಕೃತ ಸೂಚ್ಯಂಕ ಮಾಹಿತಿ, ಕಾರ್ಪೊರೇಟ್ ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಉಚಿತ ಆರಂಭಿಕ ಕೋರ್ಸ್‌ಗಳು.',
              },
              links: [
                { label: 'NSE India Portal', url: 'https://www.nseindia.com' },
                { label: 'NSE Learn (Education)', url: 'https://www.nseindia.com/learn' },
                { label: 'BSE India Portal', url: 'https://www.bseindia.com' },
              ],
            },
            {
              category: 'Structured Free Reading',
              title: { en: 'Zerodha Varsity', kn: 'ಜೆರೋಧಾ ವರ್ಸಿಟಿ (ಉಚಿತ)' },
              desc: {
                en: 'In-depth free modules on Indian equities, fundamental analysis, mutual funds, and risk management.',
                kn: 'ಭಾರತೀಯ ಷೇರು ಮಾರುಕಟ್ಟೆ, ಮೂಲಭೂತ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಮ್ಯೂಚುವಲ್ ಫಂಡ್ ಕುರಿತ ಉಚಿತ ಪಾಠಗಳು.',
              },
              links: [
                { label: 'Zerodha Varsity Home', url: 'https://zerodha.com/varsity/' },
                { label: 'Varsity Modules List', url: 'https://zerodha.com/varsity/modules/' },
                { label: 'NISM Free Learning', url: 'https://www.nism.ac.in' },
              ],
            },
          ].map((card) => (
            <div
              key={card.category}
              className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-[11px] font-medium text-slate-500">{card.category}</div>
                <BilingualText
                  text={card.title}
                  className="text-base font-semibold text-slate-900"
                  knClassName="text-sm text-slate-600 font-normal"
                />
                <BilingualText
                  text={card.desc}
                  className="text-xs text-slate-600 leading-relaxed"
                  knClassName="text-xs text-slate-500"
                />
              </div>

              <ul className="pt-3 border-t border-slate-100 space-y-2">
                {card.links.map((lnk) => (
                  <li key={lnk.url}>
                    <a
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] hover:underline"
                    >
                      <span>{lnk.label}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
