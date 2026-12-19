import React, { useMemo } from 'react';
import {
  Activity,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { GLOSSARY_TERMS } from '../data/glossary';
import { INITIAL_VIRTUAL_CASH, SIMULATOR_TICKERS } from '../data/simulatorData';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { SafeImage } from './SafeImage';
import { formatINR, useLanguage } from '../utils/i18n';
import type { ProgressState } from '../hooks/useProgress';

interface HomeViewProps {
  progress: ProgressState;
  bookmarksCount: number;
  onOpenLesson: (letter: string) => void;
  onNavigate: (view: 'syllabus' | 'glossary' | 'calculators' | 'simulator' | 'quizzes') => void;
  onOpenBookmarks: () => void;
  onOpenIndices: () => void;
}

const SIM_STORAGE_KEY = 'arthapatha_paper_sim_v1';

interface SavedSimSnapshot {
  day?: number;
  cash?: number;
  holdings?: { symbol: string; quantity: number }[];
}

function readPortfolioEquity(): { equity: number; holdingsCount: number } {
  try {
    const raw = localStorage.getItem(SIM_STORAGE_KEY);
    if (!raw) return { equity: INITIAL_VIRTUAL_CASH, holdingsCount: 0 };
    const parsed = JSON.parse(raw) as SavedSimSnapshot;
    const cash = typeof parsed.cash === 'number' ? parsed.cash : INITIAL_VIRTUAL_CASH;
    const day = typeof parsed.day === 'number' ? parsed.day : 6;
    const holdings = Array.isArray(parsed.holdings) ? parsed.holdings : [];
    const holdingsVal = holdings.reduce((sum, h) => {
      const ticker = SIMULATOR_TICKERS.find((t) => t.symbol === h.symbol);
      if (!ticker) return sum;
      const p = ticker.priceSeries[Math.min(day, ticker.priceSeries.length - 1)];
      return sum + (Number(h.quantity) || 0) * p;
    }, 0);
    return { equity: cash + holdingsVal, holdingsCount: holdings.length };
  } catch {
    return { equity: INITIAL_VIRTUAL_CASH, holdingsCount: 0 };
  }
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  bookmarksCount,
  onOpenLesson,
  onNavigate,
  onOpenBookmarks,
  onOpenIndices,
}) => {
  const { lang, t } = useLanguage();

  const flagshipLessons = useMemo(
    () => LESSONS.filter((l) => l.status === 'complete'),
    []
  );

  const portfolio = useMemo(() => readPortfolioEquity(), []);
  const hasProgress = progress.completedLessons.length > 0;
  const resumeLetter = hasProgress ? progress.lastVisitedLetter : 'A';
  const progressPct = Math.round((progress.completedLessons.length / LESSONS.length) * 100);
  const quizPassedCount = Object.values(progress.quizScores).filter(
    (s) => s.best >= Math.ceil(s.total * 0.5)
  ).length;
  const portfolioDiff = portfolio.equity - INITIAL_VIRTUAL_CASH;

  return (
    <div className="space-y-14">
      {/* Editorial 2-Column Home Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="text-xs font-medium text-[#0F5132] dark:text-emerald-400">
            <BilingualText
              text={UI.heroKicker}
              layout="inline"
              as="span"
              knClassName="text-slate-600 dark:text-slate-400"
            />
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
              onClick={() => onOpenLesson(resumeLetter)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{hasProgress ? t(UI.continueLearning) : t(UI.heroCtaPrimary)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Activity className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'kn' ? 'ಲೈವ್-ಅಭ್ಯಾಸ ಸಿಮ್ಯುಲೇಟರ್' : 'Open Live-Practice Simulator'}
              </span>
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

      {/* Personal Progress & Workspace Snapshot Strip */}
      <section
        aria-label="Your learning snapshot"
        className="grid grid-cols-2 lg:grid-cols-4 border border-[#CFE0F0] dark:border-[#243552] rounded-xl bg-white dark:bg-[#111A2E] overflow-hidden"
      >
        <button
          type="button"
          onClick={() => onNavigate('syllabus')}
          className="text-left p-5 sm:p-6 border-b lg:border-b-0 border-r border-[#CFE0F0] dark:border-[#243552] hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors cursor-pointer"
        >
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {progress.completedLessons.length}/{LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            A–Z Modules Read ({progressPct}%)
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenBookmarks}
          className="text-left p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#CFE0F0] dark:border-[#243552] hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors cursor-pointer"
        >
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {bookmarksCount}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Saved Lessons &amp; Terms
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('glossary')}
          className="text-left p-5 sm:p-6 border-r border-[#CFE0F0] dark:border-[#243552] hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors cursor-pointer"
        >
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {GLOSSARY_TERMS.length}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            EN ↔ KN Glossary · {quizPassedCount} Quizzes Passed
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('simulator')}
          className="text-left p-5 sm:p-6 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors cursor-pointer"
        >
          <div className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 font-mono tabular-nums">
            {formatINR(portfolio.equity, 0)}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Paper Portfolio ·{' '}
            <span
              className={`font-mono tabular-nums font-medium ${
                portfolioDiff >= 0
                  ? 'text-[#0F5132] dark:text-emerald-400'
                  : 'text-[#991B1B] dark:text-rose-400'
              }`}
            >
              {portfolioDiff >= 0 ? '+' : ''}
              {formatINR(portfolioDiff, 0)}
            </span>
          </div>
        </button>
      </section>

      {/* Explore the Learning Workspace */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50"
          >
            <BilingualText
              text={{ en: 'Explore Your Study & Practice Desk', kn: 'ನಿಮ್ಮ ಅಧ್ಯಯನ ಮತ್ತು ಅಭ್ಯಾಸ ವೇದಿಕೆಯನ್ನು ಅನ್ವೇಷಿಸಿ' }}
              layout="inline"
              as="span"
              knClassName="text-lg text-slate-500 dark:text-slate-400 font-normal"
            />
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Everything runs safely in your browser with static educational examples and localStorage progress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              key: 'syllabus' as const,
              icon: BookOpen,
              meta: '26 Modules · A–Z',
              title: { en: 'A–Z Syllabus', kn: 'A–Z ಪಠ್ಯಕ್ರಮ' },
              desc: {
                en: 'Structured curriculum from Demat accounts to risk psychology, plus Nifty 50, Sensex & Bank Nifty.',
                kn: 'ಡಿಮ್ಯಾಟ್ ಖಾತೆಯಿಂದ ಅಪಾಯ ನಿರ್ವಹಣೆಯವರೆಗೆ 26 ಪಾಠಗಳು ಮತ್ತು ಸೂಚ್ಯಂಕಗಳ ವಿವರ.',
              },
              cta: 'Browse syllabus',
            },
            {
              key: 'simulator' as const,
              icon: Activity,
              meta: 'Simulated Live Feed',
              title: { en: 'Paper-Trading Terminal', kn: 'ಅಭ್ಯಾಸ ವಹಿವಾಟು ಟರ್ಮಿನಲ್' },
              desc: {
                en: 'Real-time ticking quotes, candlestick charts, Level-2 market depth, Market/Limit/SL orders, and trade tape.',
                kn: 'ತತ್‌ಕ್ಷಣ ಬದಲಾಗುವ ಕಾಲ್ಪನಿಕ ಬೆಲೆಗಳು, ಚಾರ್ಟ್‌ಗಳು, ಮಾರ್ಕೆಟ್ ಡೆಪ್ತ್ ಮತ್ತು ಆರ್ಡರ್ ಅಭ್ಯಾಸ.',
              },
              cta: 'Launch terminal',
            },
            {
              key: 'calculators' as const,
              icon: Calculator,
              meta: '8 Interactive Tools',
              title: { en: 'Calculators', kn: 'ಲೆಕ್ಕಾಚಾರ ಸಾಧನಗಳು' },
              desc: {
                en: 'SIP, Step-Up, Goal Planner, Compounding, CAGR, Delivery Charges, Position Size, and Dividend Yield.',
                kn: 'SIP, ಸ್ಟೆಪ್-ಅಪ್, ಗುರಿ ಯೋಜನೆ, ಚಕ್ರಬಡ್ಡಿ, CAGR, ಶುಲ್ಕಗಳು ಮತ್ತು ಡಿವಿಡೆಂಡ್ ಲೆಕ್ಕಾಚಾರ.',
              },
              cta: 'Open calculators',
            },
            {
              key: 'quizzes' as const,
              icon: HelpCircle,
              meta: `${GLOSSARY_TERMS.length} Terms · 26 Quizzes`,
              title: { en: 'Quizzes & Progress', kn: 'ರಸಪ್ರಶ್ನೆ ಮತ್ತು ಪ್ರಗತಿ' },
              desc: {
                en: 'Test every letter module with bilingual explanations and track saved scores locally.',
                kn: 'ಪ್ರತಿ ಘಟಕದ ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಬರೆದು ನಿಮ್ಮ ತಿಳಿವಳಿಕೆಯನ್ನು ಪರೀಕ್ಷಿಸಿ.',
              },
              cta: 'View quizzes',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.key)}
                className="group text-left p-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] hover:border-[#0F5132] dark:hover:border-emerald-500 rounded-xl flex flex-col justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-[#EBF4FC] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] flex items-center justify-center text-[#0F5132] dark:text-emerald-400">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {item.meta}
                    </span>
                  </div>

                  <BilingualText
                    text={item.title}
                    className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0F5132] dark:group-hover:text-emerald-400 transition-colors"
                    knClassName="text-sm text-slate-600 dark:text-slate-300 font-normal"
                  />

                  <BilingualText
                    text={item.desc}
                    className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                    knClassName="text-xs text-slate-500 dark:text-slate-400"
                  />
                </div>

                <div className="pt-3 border-t border-[#DCE9F5] dark:border-[#1E2E47] inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] dark:text-emerald-400">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Flagship Complete Modules (A, B, C) */}
      <section className="space-y-5 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-2xl font-semibold text-slate-900 dark:text-slate-50"
            >
              <BilingualText
                text={{ en: 'Start with Complete Flagship Lessons', kn: 'ಸಂಪೂರ್ಣ ಪ್ರಮುಖ ಪಾಠಗಳಿಂದ ಆರಂಭಿಸಿ' }}
                layout="inline"
                as="span"
                knClassName="text-base text-slate-500 dark:text-slate-400 font-normal"
              />
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Modules A–G include all 10 lesson blocks, worked Indian examples, checklists, and bilingual quizzes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('syllabus')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
          >
            <span>View all 26 modules</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {flagshipLessons.map((lesson) => {
            const isRead = progress.completedLessons.includes(lesson.letter);
            return (
              <button
                key={lesson.letter}
                type="button"
                onClick={() => onOpenLesson(lesson.letter)}
                className="group text-left p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] hover:border-[#0F5132] dark:hover:border-emerald-500 rounded-xl flex flex-col justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      style={{ fontFamily: 'var(--font-display)' }}
                      className="text-3xl font-semibold text-[#0F5132] dark:text-emerald-400 leading-none"
                    >
                      {lesson.letter}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Complete · {lesson.readMinutes} min
                    </span>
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
                </div>

                <div className="pt-3 border-t border-[#DCE9F5] dark:border-[#1E2E47] flex items-center justify-between text-xs">
                  {isRead ? (
                    <span className="inline-flex items-center gap-1 font-medium text-[#0F5132] dark:text-emerald-400">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{lesson.level}</span>
                  )}
                  <span className="font-medium text-slate-700 dark:text-slate-200 group-hover:text-[#0F5132] dark:group-hover:text-emerald-400 inline-flex items-center gap-1">
                    Read <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Safe Practice & Official Indian Portals */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F5132] dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Why Beginners Use ArthaPatha</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: TrendingUp,
                title: { en: 'Simulated Live Practice', kn: 'ಅಭ್ಯಾಸ ವಹಿವಾಟು ಅನುಭವ' },
                text: {
                  en: 'Practice Market, Limit, and Stop-Loss orders on ticking fictional stocks with realistic Indian delivery charges.',
                  kn: 'ಭಾರತೀಯ ಶುಲ್ಕಗಳೊಂದಿಗೆ ಕಾಲ್ಪನಿಕ ಷೇರುಗಳ ಮೇಲೆ ಮಾರ್ಕೆಟ್, ಲಿಮಿಟ್ ಮತ್ತು ಸ್ಟಾಪ್-ಲಾಸ್ ಅಭ್ಯಾಸ ಮಾಡಿ.',
                },
              },
              {
                icon: Bookmark,
                title: { en: 'Save & Revise Anytime', kn: 'ಯಾವಾಗ ಬೇಕಾದರೂ ಪುನರಾವರ್ತನೆ' },
                text: {
                  en: 'Bookmark tough lessons or Kannada-English glossary definitions and revisit them instantly from any page.',
                  kn: 'ಕಷ್ಟದ ಪಾಠಗಳು ಅಥವಾ ಪದಗಳನ್ನು ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿ ತ್ವರಿತವಾಗಿ ಮರಳಿ ಓದಿ.',
                },
              },
            ].map((pt) => {
              const Icon = pt.icon;
              return (
                <div key={pt.title.en} className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    <Icon className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>{lang === 'kn' ? pt.title.kn : pt.title.en}</span>
                  </div>
                  <BilingualText
                    text={pt.text}
                    className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                    knClassName="text-xs text-slate-500 dark:text-slate-400"
                  />
                </div>
              );
            })}
          </div>
          <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
            <button
              type="button"
              onClick={onOpenIndices}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <span>
                {lang === 'kn'
                  ? 'ನಿಫ್ಟಿ 50, ಸೆನ್ಸೆಕ್ಸ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ನಿಫ್ಟಿ ಮಾರ್ಗದರ್ಶಿ'
                  : 'Open Nifty 50, Sensex & Bank Nifty Overview'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-3">
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Official Regulators &amp; Free Study Portals
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Verify brokers, learn official exchange rules, or file investor grievances directly on Indian portals.
          </p>
          <ul className="space-y-2 pt-1">
            {[
              { label: 'SEBI Investor Education Portal', url: 'https://investor.sebi.gov.in' },
              { label: 'SCORES Grievance Portal', url: 'https://scores.sebi.gov.in' },
              { label: 'NSE India · Learn', url: 'https://www.nseindia.com/learn' },
              { label: 'Zerodha Varsity (Free Modules)', url: 'https://zerodha.com/varsity/' },
            ].map((lnk) => (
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
      </section>
    </div>
  );
};
