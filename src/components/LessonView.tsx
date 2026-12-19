import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Bookmark,
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Printer,
  Square,
} from 'lucide-react';
import type { Lesson } from '../data/schema';
import { LESSONS } from '../data/lessons';
import { GLOSSARY_BY_ID } from '../data/glossary';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../utils/i18n';
import { buildLessonTextSummary, downloadLessonTextSummary } from '../utils/exportLesson';
import type { ProgressState } from '../hooks/useProgress';

interface LessonViewProps {
  lesson: Lesson;
  progress: ProgressState;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onBack: () => void;
  onOpenLesson: (letter: string) => void;
  onOpenGlossaryTerm: (termId: string) => void;
  onToggleComplete: (letter: string) => void;
  onToggleCheckItem: (letter: string, idx: number) => void;
  onRecordQuizScore: (letter: string, score: number, total: number) => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  progress,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onOpenLesson,
  onOpenGlossaryTerm,
  onToggleComplete,
  onToggleCheckItem,
  onRecordQuizScore,
}) => {
  const { lang, t } = useLanguage();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const exportMenuRef = useRef<HTMLDivElement | null>(null);

  // Reset quiz selection state when switching lessons
  useEffect(() => {
    setSelectedAnswers({});
    setSubmittedQuiz(false);
    setExportOpen(false);
    setExportNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.letter]);

  // Close export dropdown on outside click or Escape
  useEffect(() => {
    if (!exportOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [exportOpen]);

  const showNotice = (msg: string) => {
    setExportNotice(msg);
    window.setTimeout(() => setExportNotice(null), 3200);
  };

  const handlePrintPdf = () => {
    setExportOpen(false);
    // Allow dropdown to unmount cleanly before invoking print dialog
    window.setTimeout(() => window.print(), 60);
  };

  const handleDownloadTxt = () => {
    const filename = downloadLessonTextSummary(lesson, lang, progress.checkedItems);
    setExportOpen(false);
    showNotice(`Saved ${filename}`);
  };

  const handleCopySummary = async () => {
    const text = buildLessonTextSummary(lesson, lang, progress.checkedItems);
    setExportOpen(false);
    try {
      await navigator.clipboard.writeText(text);
      showNotice('Summary copied to clipboard');
    } catch {
      showNotice('Could not copy automatically — try Download .txt');
    }
  };

  const idx = LESSONS.findIndex((l) => l.letter === lesson.letter);
  const prevLesson = idx > 0 ? LESSONS[idx - 1] : null;
  const nextLesson = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  const isCompleted = progress.completedLessons.includes(lesson.letter);

  const handleSubmitQuiz = () => {
    let score = 0;
    for (const q of lesson.quiz) {
      if (selectedAnswers[q.id] === q.correctIndex) score += 1;
    }
    setSubmittedQuiz(true);
    onRecordQuizScore(lesson.letter, score, lesson.quiz.length);
  };

  const quizScore = lesson.quiz.reduce(
    (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <article className="space-y-12 max-w-4xl mx-auto print:space-y-8">
      {/* Print-Only Header */}
      <div className="hidden print:flex items-baseline justify-between border-b-2 border-[#0F5132] pb-3 mb-4">
        <div>
          <div className="text-base font-bold text-[#0F5132]">ArthaPatha — Indian Share Market A–Z</div>
          <div className="text-xs text-slate-600">
            Offline Study Sheet · Module {lesson.letter} of Z ({lang === 'both' ? 'English + Kannada' : lang === 'kn' ? 'Kannada' : 'English'})
          </div>
        </div>
        <div className="text-[11px] text-slate-500">Educational only · Illustrative figures</div>
      </div>

      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CFE0F0] dark:border-[#243552] pb-4 print:hidden">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-[#0F5132] dark:hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t(UI.backToSyllabus)}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {/* Export Dropdown: PDF Print / Text Summary / Copy */}
          <div className="relative" ref={exportMenuRef}>
            <button
              type="button"
              onClick={() => setExportOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={exportOpen}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border bg-white dark:bg-[#111A2E] text-slate-800 dark:text-slate-100 border-[#BFD4E8] dark:border-[#2E4263] hover:border-[#0F5132] dark:hover:border-emerald-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'kn' ? 'ರಫ್ತು / PDF' : 'Export'}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </button>

            {exportOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-1.5 w-60 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] shadow-xl py-1.5 z-30"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={handlePrintPdf}
                  className="w-full px-3.5 py-2.5 text-left text-xs text-slate-800 dark:text-slate-100 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] flex items-center gap-2.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Print / Save as PDF</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Clean A4 layout with Kannada fonts</div>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleDownloadTxt}
                  className="w-full px-3.5 py-2.5 text-left text-xs text-slate-800 dark:text-slate-100 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] flex items-center gap-2.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Download Summary (.txt)</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">All 10 blocks + quiz answer key</div>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => void handleCopySummary()}
                  className="w-full px-3.5 py-2.5 text-left text-xs text-slate-800 dark:text-slate-100 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] flex items-center gap-2.5 cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Copy Text Summary</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Paste into Notes or study groups</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isBookmarked
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#0F5132] dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                : 'bg-white dark:bg-[#111A2E] text-slate-800 dark:text-slate-100 border-[#BFD4E8] dark:border-[#2E4263] hover:border-[#0F5132] dark:hover:border-emerald-400'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>
              {isBookmarked
                ? lang === 'kn' ? 'ಉಳಿಸಲಾಗಿದೆ' : 'Saved'
                : lang === 'kn' ? 'ಉಳಿಸಿ' : 'Save'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(lesson.letter)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                : 'bg-white dark:bg-[#111A2E] text-slate-800 dark:text-slate-100 border-[#BFD4E8] dark:border-[#2E4263] hover:border-[#0F5132] dark:hover:border-emerald-400'
            }`}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isCompleted ? t(UI.markedComplete) : t(UI.markComplete)}</span>
          </button>
        </div>
      </div>

      {/* Inline Export Feedback Notice */}
      {exportNotice && (
        <div
          role="status"
          className="print:hidden px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs font-medium text-[#0F5132] dark:text-emerald-300 flex items-center gap-2"
        >
          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{exportNotice}</span>
        </div>
      )}

      {/* Lesson Hero Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-[#0F5132] dark:text-emerald-400">Module {lesson.letter} of Z</span>
          <span aria-hidden="true">·</span>
          <span>
            {lesson.status === 'complete' ? t(UI.statusComplete) : t(UI.statusOverview)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="capitalize">{lesson.level}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{lesson.readMinutes} min read</span>
        </div>

        <h1
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-50 leading-tight"
        >
          {lang === 'kn' ? (
            <span lang="kn" className="leading-[1.6]">{lesson.title.kn}</span>
          ) : (
            <>
              <span lang="en">{lesson.title.en}</span>
              {lang === 'both' && (
                <span lang="kn" className="block mt-2 text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-300 leading-[1.8]">
                  {lesson.title.kn}
                </span>
              )}
            </>
          )}
        </h1>

        <BilingualText
          text={lesson.subtitle}
          className="text-base text-slate-600 dark:text-slate-300 max-w-3xl"
          knClassName="text-sm text-slate-500 dark:text-slate-400"
        />

        {lesson.status === 'overview' && (
          <div className="p-4 rounded-lg bg-[#DCE9F5]/70 dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-700 dark:text-slate-300">
            <span className="font-semibold">Status notice:</span>{' '}
            <span>{t(UI.nativeReviewNote)}</span>
          </div>
        )}

        {lesson.letter === 'A' && (
          <div className="pt-2">
            <div className="rounded-xl overflow-hidden border border-[#CFE0F0] dark:border-[#243552] bg-white dark:bg-[#111A2E] max-h-[340px]">
              <SafeImage
                src="/src/assets/images/lesson_demat_vault_1797706636291.jpg"
                alt="Editorial architectural illustration representing a digital Demat depository vault"
                className="w-full h-[260px] sm:h-[320px] object-cover"
                fallbackLabel="Bank Account · Trading Account · CDSL/NSDL Demat Vault"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Visual analogy: Your Demat account sits inside CDSL/NSDL as an independent electronic vault linked to your PAN.
            </p>
          </div>
        )}
      </header>

      {/* Block 1: Concept */}
      <section className="space-y-4 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
        >
          <BilingualText text={UI.block1Concept} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
        </h2>
        <BilingualText
          text={lesson.concept.summary}
          className="text-base font-medium text-slate-800 dark:text-slate-100"
          knClassName="text-[15px] text-slate-600 dark:text-slate-300 font-normal"
        />
        <div className="space-y-4">
          {lesson.concept.paragraphs.map((p, i) => (
            <BilingualText
              key={i}
              text={p}
              className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed"
              knClassName="text-[14px] text-slate-600 dark:text-slate-400"
            />
          ))}
        </div>
        <div className="p-5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/60 space-y-1">
          <div className="text-xs font-semibold text-[#0F5132] dark:text-emerald-300">Key Takeaway</div>
          <BilingualText
            text={lesson.concept.keyTakeaway}
            className="text-sm font-medium text-slate-900 dark:text-slate-100"
            knClassName="text-sm text-slate-700 dark:text-slate-300 font-normal"
          />
        </div>
      </section>

      {/* Block 2: Indian Market Mechanics */}
      <section className="space-y-4 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
        >
          <BilingualText text={UI.block2IndianMechanics} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
        </h2>
        <BilingualText text={lesson.indianMechanics.summary} className="text-sm text-slate-600 dark:text-slate-300" knClassName="text-slate-500 dark:text-slate-400" />
        <ul className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl">
          {lesson.indianMechanics.points.map((pt, i) => (
            <li key={i} className="p-4 sm:p-5 flex gap-3.5 items-start">
              <span className="font-mono text-xs font-semibold text-[#0F5132] dark:text-emerald-400 pt-0.5 tabular-nums shrink-0">
                0{i + 1}.
              </span>
              <BilingualText
                text={pt}
                className="text-sm text-slate-800 dark:text-slate-200"
                knClassName="text-[13.5px] text-slate-600 dark:text-slate-400"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Block 3: Worked Example Table */}
      <section className="space-y-4 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
          >
            <BilingualText text={UI.block3WorkedExample} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
          </h2>
          <span className="text-xs font-medium text-amber-800 dark:text-amber-400">
            Illustrative example only
          </span>
        </div>

        <div className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552]">
            <BilingualText
              text={lesson.workedExample.caption}
              className="text-xs font-medium text-slate-700 dark:text-slate-200"
              knClassName="text-slate-500 dark:text-slate-400"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#CFE0F0] dark:border-[#243552]">
                  {lesson.workedExample.headers.map((h, i) => (
                    <th key={i} className="px-4 py-3 text-xs font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      <BilingualText text={h} as="span" knClassName="text-[11px] font-normal text-slate-500 dark:text-slate-400" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
                {lesson.workedExample.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#F2F7FD]/70 dark:hover:bg-[#17233A]/70">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-3.5 text-sm text-slate-700 dark:text-slate-200 tabular-nums align-top">
                        <BilingualText text={cell} as="span" knClassName="text-xs text-slate-500 dark:text-slate-400" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 bg-[#F2F7FD]/80 dark:bg-[#17233A]/80 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
            <BilingualText
              text={lesson.workedExample.note}
              className="text-xs text-slate-500 dark:text-slate-400"
            />
          </div>
        </div>
      </section>

      {/* Block 4: Step-by-Step */}
      <section className="space-y-4 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
        >
          <BilingualText text={UI.block4StepByStep} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
        </h2>
        <div className="space-y-3">
          {lesson.stepByStep.map((item) => (
            <div
              key={item.step}
              className="p-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl flex gap-4 items-start"
            >
              <span className="font-mono text-sm font-semibold text-[#0F5132] dark:text-emerald-400 tabular-nums shrink-0 w-7">
                {String(item.step).padStart(2, '0')}
              </span>
              <div className="space-y-1.5">
                <BilingualText
                  text={item.title}
                  className="text-sm font-semibold text-slate-900 dark:text-slate-100"
                  knClassName="text-sm text-slate-700 dark:text-slate-300 font-normal"
                />
                <BilingualText
                  text={item.detail}
                  className="text-sm text-slate-600 dark:text-slate-300"
                  knClassName="text-xs text-slate-500 dark:text-slate-400"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Block 5: Common Mistakes & Cost */}
      <section className="space-y-4 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
        >
          <BilingualText text={UI.block5Mistakes} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
        </h2>
        <div className="space-y-3">
          {lesson.commonMistakes.map((m, i) => (
            <div key={i} className="p-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-2.5">
              <div className="text-xs font-semibold text-[#991B1B] dark:text-rose-400">Mistake {i + 1}</div>
              <BilingualText text={m.mistake} className="text-sm font-semibold text-slate-900 dark:text-slate-100" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
                <div>
                  <div className="text-xs font-medium text-amber-800 dark:text-amber-400 mb-1">Likely Cost</div>
                  <BilingualText text={m.cost} className="text-xs text-slate-700 dark:text-slate-300" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#0F5132] dark:text-emerald-400 mb-1">Safer Habit</div>
                  <BilingualText text={m.fix} className="text-xs text-slate-700 dark:text-slate-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Block 6: Risk-First Box (subtle hairline + tint, NO thick border-l-4) */}
      <section className="p-6 rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/60 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <BilingualText text={UI.block6RiskFirst} layout="inline" as="span" knClassName="text-amber-800 dark:text-amber-200 font-normal" />
        </div>
        <BilingualText
          text={lesson.riskFirst.headline}
          className="text-sm font-semibold text-slate-900 dark:text-amber-50"
          knClassName="text-sm text-slate-800 dark:text-amber-100/90 font-normal"
        />
        <ul className="space-y-2 pt-1">
          {lesson.riskFirst.warnings.map((w, i) => (
            <li key={i} className="text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5">
              <span aria-hidden="true" className="text-amber-800 dark:text-amber-400 font-bold">·</span>
              <BilingualText text={w} className="text-xs sm:text-sm text-slate-700 dark:text-slate-200" knClassName="text-slate-600 dark:text-amber-100/80" />
            </li>
          ))}
        </ul>
      </section>

      {/* Block 7: Interactive Checklist */}
      <section className="space-y-4 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
        >
          <BilingualText text={UI.block7Checklist} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
        </h2>
        <div className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
          {lesson.checklist.map((item, i) => {
            const checked = !!progress.checkedItems[`${lesson.letter}:${i}`];
            return (
              <button
                key={i}
                type="button"
                onClick={() => onToggleCheckItem(lesson.letter, i)}
                className="w-full text-left p-4 flex items-start gap-3 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors cursor-pointer"
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <BilingualText
                  text={item}
                  className={`text-sm ${checked ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}
                  knClassName="text-xs text-slate-600 dark:text-slate-400 no-underline"
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Block 8: Clickable Glossary Chips */}
      <section className="space-y-4 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
        >
          <BilingualText text={UI.block8Glossary} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
        </h2>
        <div className="flex flex-wrap gap-2">
          {lesson.glossaryTermIds.map((termId) => {
            const term = GLOSSARY_BY_ID[termId];
            if (!term) return null;
            return (
              <button
                key={termId}
                type="button"
                onClick={() => onOpenGlossaryTerm(termId)}
                className="px-3.5 py-2 text-xs font-medium bg-white dark:bg-[#111A2E] text-slate-800 dark:text-slate-200 border border-[#BFD4E8] dark:border-[#2E4263] hover:border-[#0F5132] dark:hover:border-emerald-400 hover:text-[#0F5132] dark:hover:text-emerald-400 rounded-lg transition-colors cursor-pointer text-left"
              >
                <span lang="en">{term.term.en}</span>
                {lang !== 'en' && (
                  <span lang="kn" className="ml-1.5 text-slate-500 dark:text-slate-400 leading-[1.8]">
                    ({term.term.kn})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Block 9: Interactive Lesson Quiz */}
      <section className="space-y-5 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
          >
            <BilingualText text={UI.block9Quiz} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
          </h2>
          {progress.quizScores[lesson.letter] && (
            <span className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
              Best saved: {progress.quizScores[lesson.letter].best}/{progress.quizScores[lesson.letter].total}
            </span>
          )}
        </div>

        <div className="space-y-4">
          {lesson.quiz.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={q.id} className="p-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-4">
                <div className="flex gap-2.5 items-start">
                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 pt-0.5 tabular-nums">
                    Q{qIdx + 1}.
                  </span>
                  <BilingualText text={q.question} className="text-sm font-semibold text-slate-900 dark:text-slate-100" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = chosen === oIdx;
                    let cls =
                      'bg-[#F2F7FD]/70 dark:bg-[#17233A]/70 border-[#CFE0F0] dark:border-[#243552] text-slate-800 dark:text-slate-200 hover:border-[#8AB4D8] dark:hover:border-slate-500';
                    if (submittedQuiz) {
                      if (oIdx === q.correctIndex) {
                        cls =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-[#0F5132] dark:border-emerald-500 text-[#0F5132] dark:text-emerald-200';
                      } else if (isSelected && oIdx !== q.correctIndex) {
                        cls =
                          'bg-red-50 dark:bg-rose-950/50 border-[#991B1B] dark:border-rose-500 text-[#991B1B] dark:text-rose-200';
                      }
                    } else if (isSelected) {
                      cls =
                        'bg-emerald-50/70 dark:bg-emerald-950/40 border-[#0F5132] dark:border-emerald-500 text-slate-900 dark:text-emerald-100';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          if (submittedQuiz) return;
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                        }}
                        className={`text-left p-3.5 text-xs rounded-lg border transition-colors cursor-pointer ${cls}`}
                      >
                        <BilingualText text={opt} knClassName="text-[12px]" />
                      </button>
                    );
                  })}
                </div>

                {submittedQuiz && (
                  <div className="pt-3 border-t border-[#DCE9F5] dark:border-[#1E2E47] text-xs space-y-1 print:hidden">
                    <span
                      className={`font-semibold ${
                        isCorrect ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
                      }`}
                    >
                      {isCorrect ? t(UI.correctLabel) : t(UI.incorrectLabel)}
                    </span>
                    <BilingualText text={q.explanation} className="text-slate-600 dark:text-slate-300" />
                  </div>
                )}

                {/* Print-only Answer Key */}
                <div className="hidden print:block pt-2 border-t border-slate-200 text-xs text-slate-700">
                  <span className="font-semibold text-[#0F5132]">
                    Answer: {String.fromCharCode(65 + q.correctIndex)}.
                  </span>{' '}
                  <BilingualText text={q.explanation} as="span" layout="inline" className="text-slate-700" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 print:hidden">
          {!submittedQuiz ? (
            <button
              type="button"
              disabled={Object.keys(selectedAnswers).length < lesson.quiz.length}
              onClick={handleSubmitQuiz}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
            >
              {t(UI.submitAnswer)}
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                Score: {quizScore}/{lesson.quiz.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedAnswers({});
                  setSubmittedQuiz(false);
                }}
                className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg cursor-pointer"
              >
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Block 10: Official Sources */}
      <section className="space-y-3 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100"
        >
          <BilingualText text={UI.block10Sources} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
        </h2>
        <ul className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl">
          {lesson.sources.map((src, i) => (
            <li key={i} className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5132] dark:text-emerald-400 hover:underline"
                >
                  <span>{src.label.en}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                {lang !== 'en' && (
                  <div lang="kn" className="text-xs text-slate-600 dark:text-slate-400 leading-[1.8]">
                    {src.label.kn}
                  </div>
                )}
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">{src.publisher}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Print-Only Educational Disclaimer Footer */}
      <div className="hidden print:block pt-4 mt-6 border-t border-slate-300 text-[11px] text-slate-600 space-y-1">
        <div className="font-semibold text-slate-800">Educational Notice &amp; SEBI Investor Protection</div>
        <p>
          ArthaPatha is strictly an educational resource. Nothing in this document is investment advice, a stock tip, or a return guarantee. All worked examples are static illustrative figures only.
        </p>
        <p>SEBI Investor Education: https://investor.sebi.gov.in · SCORES: https://scores.sebi.gov.in</p>
      </div>

      {/* Previous / Next Module Navigation */}
      <nav
        aria-label="Lesson navigation"
        className="pt-8 border-t border-[#CFE0F0] dark:border-[#243552] flex items-center justify-between gap-4 print:hidden"
      >
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onOpenLesson(prevLesson.letter)}
            className="text-left group inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 hover:text-[#0F5132] dark:hover:text-emerald-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {prevLesson.letter}. {t(prevLesson.title)}
            </span>
          </button>
        ) : (
          <span />
        )}
        {nextLesson ? (
          <button
            type="button"
            onClick={() => onOpenLesson(nextLesson.letter)}
            className="text-right group inline-flex items-center gap-2 text-sm font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
          >
            <span>
              {nextLesson.letter}. {t(nextLesson.title)}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
          >
            Finish A–Z Curriculum
          </button>
        )}
      </nav>
    </article>
  );
};
