import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Check, ExternalLink, Search, X } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { GLOSSARY_BY_ID, GLOSSARY_TERMS } from '../data/glossary';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { SafeImage } from './SafeImage';
import { MarketIndicesSection } from './MarketIndicesSection';
import { useLanguage } from '../utils/i18n';
import type { ProgressState } from '../hooks/useProgress';

interface SyllabusViewProps {
  progress: ProgressState;
  bookmarkedLessons: string[];
  onToggleBookmark: (letter: string) => void;
  onOpenLesson: (letter: string) => void;
  onOpenSimulator: () => void;
  onOpenGlossary: () => void;
}

type SyllabusFilter = 'all' | 'complete' | 'overview' | 'done' | 'saved';

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  progress,
  bookmarkedLessons,
  onToggleBookmark,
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

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    return LESSONS.filter((lesson) => {
      if (filter === 'complete' && lesson.status !== 'complete') return false;
      if (filter === 'overview' && lesson.status !== 'overview') return false;
      if (filter === 'done' && !progress.completedLessons.includes(lesson.letter)) return false;
      if (filter === 'saved' && !bookmarkedLessons.includes(lesson.letter)) return false;
      if (tokens.length === 0) return true;

      const glossaryText = lesson.glossaryTermIds
        .map((id) => {
          const g = GLOSSARY_BY_ID[id];
          return g ? `${g.term.en} ${g.term.kn}` : '';
        })
        .join(' ');

      const syllabusText = lesson.syllabusPoints.map((p) => `${p.en} ${p.kn}`).join(' ');
      const conceptText = [
        lesson.concept.summary.en,
        lesson.concept.summary.kn,
        lesson.concept.keyTakeaway.en,
        lesson.concept.keyTakeaway.kn,
        ...lesson.concept.paragraphs.map((p) => `${p.en} ${p.kn}`),
      ].join(' ');

      const mechanicsText = [
        lesson.indianMechanics.summary.en,
        lesson.indianMechanics.summary.kn,
        ...lesson.indianMechanics.points.map((p) => `${p.en} ${p.kn}`),
      ].join(' ');

      const mistakesText = lesson.commonMistakes
        .map((m) => `${m.mistake.en} ${m.mistake.kn} ${m.fix.en} ${m.fix.kn}`)
        .join(' ');

      const haystack = [
        lesson.letter,
        lesson.slug.replace(/-/g, ' '),
        lesson.title.en,
        lesson.title.kn,
        lesson.subtitle.en,
        lesson.subtitle.kn,
        syllabusText,
        conceptText,
        mechanicsText,
        mistakesText,
        glossaryText,
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((tok) =>
        tok.length === 1
          ? lesson.letter.toLowerCase() === tok || haystack.includes(tok)
          : haystack.includes(tok)
      );
    }).map((lesson) => {
      if (tokens.length === 0) return { lesson, matchHint: null as string | null };

      const qFull = query.trim().toLowerCase();
      const titleHit =
        lesson.title.en.toLowerCase().includes(qFull) ||
        lesson.title.kn.toLowerCase().includes(qFull);

      if (titleHit) return { lesson, matchHint: null as string | null };

      const pointHit = lesson.syllabusPoints.find(
        (p) =>
          tokens.some((tok) => p.en.toLowerCase().includes(tok)) ||
          tokens.some((tok) => p.kn.toLowerCase().includes(tok))
      );
      if (pointHit) {
        return {
          lesson,
          matchHint: lang === 'kn' ? pointHit.kn : pointHit.en,
        };
      }

      const glossaryHit = lesson.glossaryTermIds
        .map((id) => GLOSSARY_BY_ID[id])
        .find(
          (g) =>
            g &&
            tokens.some(
              (tok) =>
                g.term.en.toLowerCase().includes(tok) || g.term.kn.toLowerCase().includes(tok)
            )
        );
      if (glossaryHit) {
        return {
          lesson,
          matchHint: `Glossary: ${lang === 'kn' ? glossaryHit.term.kn : glossaryHit.term.en}`,
        };
      }

      return { lesson, matchHint: null as string | null };
    });
  }, [filter, query, progress.completedLessons, bookmarkedLessons, lang]);

  const matchingLetters = useMemo(
    () => new Set(searchResults.map((r) => r.lesson.letter)),
    [searchResults]
  );

  const progressPct = Math.round((progress.completedLessons.length / LESSONS.length) * 100);

  return (
    <div className="space-y-16">
      {/* Editorial 2-Column Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="text-xs font-medium text-[#0F5132] dark:text-emerald-400">
            <BilingualText text={UI.heroKicker} layout="inline" as="span" knClassName="text-slate-600 dark:text-slate-400" />
          </div>

          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.14]"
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
                    className="block mt-3 text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-300 leading-[1.75]"
                  >
                    {UI.heroTitle.kn}
                  </span>
                )}
              </>
            )}
          </h1>

          <BilingualText
            text={UI.heroSubtitle}
            className="text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl"
            knClassName="text-sm text-slate-600 dark:text-slate-400"
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenLesson('A')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t(UI.heroCtaPrimary)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenSimulator}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t(UI.heroCtaSecondary)}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-[#CFE0F0] dark:border-[#243552] bg-white dark:bg-[#111A2E]">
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
        className="grid grid-cols-2 lg:grid-cols-4 border border-[#CFE0F0] dark:border-[#243552] rounded-xl bg-white dark:bg-[#111A2E] overflow-hidden"
      >
        <div className="p-5 sm:p-6 border-b lg:border-b-0 border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            A–Z Modules · {completeCount} Complete, {overviewCount} Overview
          </div>
        </div>
        <div className="p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {progress.completedLessons.length}/{LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Modules Read ({progressPct}%)
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenGlossary}
          className="text-left p-5 sm:p-6 border-r border-[#CFE0F0] dark:border-[#243552] hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors cursor-pointer"
        >
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {GLOSSARY_TERMS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Verified EN ↔ KN Glossary Terms
          </div>
        </button>
        <div className="p-5 sm:p-6">
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {quizPassedCount}/{LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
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
              className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50"
            >
              A–Z Syllabus Directory
            </h2>
            <div className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-2">
              <span>{completeCount} complete flagship lessons (A, B, C)</span>
              <span aria-hidden="true">·</span>
              <span>{overviewCount} core draft overviews (D–Z, awaiting native review)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Real-Time Keyword Search */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                role="searchbox"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && query) setQuery('');
                }}
                aria-label="Search lessons by title or keyword"
                placeholder={
                  lang === 'kn'
                    ? 'ಶೀರ್ಷಿಕೆ ಅಥವಾ ಪದ ಹುಡುಕಿ (ಉದಾ: ಡಿಮ್ಯಾಟ್, SIP)…'
                    : 'Search title or keyword (e.g. Demat, SIP, TPIN)…'
                }
                className="w-full sm:w-72 pl-9 pr-9 py-2 text-sm bg-white dark:bg-[#111A2E] border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear lesson search"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Interactive Segmented Filter */}
            <div className="inline-flex items-center p-1 bg-[#DCE9F5] dark:bg-[#17233A] rounded-lg border border-[#CFE0F0] dark:border-[#243552] overflow-x-auto">
              {(
                [
                  ['all', `All (${LESSONS.length})`],
                  ['complete', `Complete (${completeCount})`],
                  ['overview', `Draft (${overviewCount})`],
                  ['done', `Read (${progress.completedLessons.length})`],
                  ['saved', `Saved (${bookmarkedLessons.length})`],
                ] as [SyllabusFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === key
                      ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Search Result Summary */}
        {query.trim() && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-lg px-4 py-2.5">
            <span>
              Showing <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{searchResults.length}</span> of {LESSONS.length} modules for “{query.trim()}”
            </span>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Compact A–Z Jump Strip */}
        <div className="flex flex-wrap gap-1.5" aria-label="Jump to letter module">
          {LESSONS.map((lesson) => {
            const isRead = progress.completedLessons.includes(lesson.letter);
            const isComplete = lesson.status === 'complete';
            const isMatch = !query.trim() || matchingLetters.has(lesson.letter);
            return (
              <button
                key={lesson.letter}
                type="button"
                onClick={() => onOpenLesson(lesson.letter)}
                title={`${lesson.letter}: ${lesson.title.en}`}
                className={`w-9 h-9 rounded-md text-xs font-mono font-semibold border transition-all cursor-pointer ${
                  !isMatch
                    ? 'opacity-30 bg-[#F2F7FD] dark:bg-[#111A2E] text-slate-400 dark:text-slate-500 border-[#CFE0F0] dark:border-[#243552]'
                    : isRead
                    ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                    : isComplete
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#0F5132] dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                    : 'bg-white dark:bg-[#111A2E] text-slate-700 dark:text-slate-200 border-[#CFE0F0] dark:border-[#243552] hover:border-[#8AB4D8] dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lesson.letter}
              </button>
            );
          })}
        </div>

        {/* Zero-Pill Editorial Module Grid */}
        {searchResults.length === 0 ? (
          <div className="py-16 text-center bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl px-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {filter === 'saved' && !query.trim()
                ? lang === 'kn'
                  ? 'ಇನ್ನೂ ಯಾವುದೇ ಪಾಠಗಳನ್ನು ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿಲ್ಲ. ಯಾವುದೇ ಪಾಠದ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಬುಕ್‌ಮಾರ್ಕ್ ಐಕಾನ್ ಒತ್ತಿ.'
                  : 'No lessons bookmarked yet. Click the bookmark icon on any module card or inside a lesson to save it here.'
                : `No modules match “${query.trim()}”. Try keywords like Demat, SIP, CDSL, Dividend, P/E, or Stop-Loss.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="mt-3 text-sm font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Show all 26 modules
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#CFE0F0] dark:bg-[#243552] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
            {searchResults.map(({ lesson, matchHint }) => {
              const isRead = progress.completedLessons.includes(lesson.letter);
              const isSaved = bookmarkedLessons.includes(lesson.letter);
              const qScore = progress.quizScores[lesson.letter];
              return (
                <div
                  key={lesson.letter}
                  className="relative group bg-white dark:bg-[#111A2E] hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.letter)}
                    className="w-full h-full text-left p-6 flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-3 pr-8">
                        <span
                          style={{ fontFamily: 'var(--font-display)' }}
                          className="text-3xl font-semibold text-[#0F5132] dark:text-emerald-400 leading-none tabular-nums"
                        >
                          {lesson.letter}
                        </span>
                        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 whitespace-nowrap">
                          <span>{lesson.status === 'complete' ? 'Complete' : 'Draft overview'}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{lesson.readMinutes} min</span>
                        </div>
                      </div>

                      <BilingualText
                        text={lesson.title}
                        className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0F5132] dark:group-hover:text-emerald-400 transition-colors"
                        knClassName="text-sm text-slate-600 dark:text-slate-300 font-normal"
                      />

                      <p
                        lang={lang === 'kn' ? 'kn' : 'en'}
                        className={`text-xs text-slate-500 dark:text-slate-400 ${lang === 'kn' ? 'leading-[1.8]' : 'leading-relaxed'}`}
                      >
                        {lang === 'kn' ? lesson.subtitle.kn : lesson.subtitle.en}
                      </p>

                      {matchHint && (
                        <div className="text-[11px] text-[#0F5132] dark:text-emerald-400 font-medium pt-1">
                          Matched: <span lang={lang === 'kn' ? 'kn' : 'en'} className="font-normal text-slate-700 dark:text-slate-300">{matchHint}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#DCE9F5] dark:border-[#1E2E47] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-2">
                        {isRead ? (
                          <span className="inline-flex items-center gap-1 font-medium text-[#0F5132] dark:text-emerald-400">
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
                      <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-[#0F5132] dark:group-hover:text-emerald-400 inline-flex items-center gap-1">
                        Open <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(lesson.letter)}
                    aria-pressed={isSaved}
                    aria-label={
                      isSaved
                        ? `Remove lesson ${lesson.letter} from bookmarks`
                        : `Bookmark lesson ${lesson.letter}`
                    }
                    title={isSaved ? 'Remove bookmark' : 'Save lesson to bookmarks'}
                    className={`absolute top-5 right-4 z-10 p-1.5 rounded-md transition-colors cursor-pointer ${
                      isSaved
                        ? 'text-[#0F5132] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                        : 'text-slate-400 dark:text-slate-500 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:bg-[#DCE9F5]/80 dark:hover:bg-[#243552]'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Market Indices Overview: Nifty 50, Sensex & Bank Nifty */}
      <MarketIndicesSection />

      {/* Direct Access to SEBI, NSE & Zerodha Varsity */}
      <section className="space-y-5 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <div className="space-y-1">
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-2xl font-semibold text-slate-900 dark:text-slate-100"
          >
            <BilingualText
              text={{ en: 'Official Market & Free Study Portals', kn: 'ಅಧಿಕೃತ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಉಚಿತ ಅಧ್ಯಯನ ವೇದಿಕೆಗಳು' }}
              layout="inline"
              as="span"
              knClassName="text-base text-slate-500 dark:text-slate-400 font-normal"
            />
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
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
              className="p-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{card.category}</div>
                <BilingualText
                  text={card.title}
                  className="text-base font-semibold text-slate-900 dark:text-slate-100"
                  knClassName="text-sm text-slate-600 dark:text-slate-300 font-normal"
                />
                <BilingualText
                  text={card.desc}
                  className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                  knClassName="text-xs text-slate-500 dark:text-slate-400"
                />
              </div>

              <ul className="pt-3 border-t border-[#DCE9F5] dark:border-[#1E2E47] space-y-2">
                {card.links.map((lnk) => (
                  <li key={lnk.url}>
                    <a
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline"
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
