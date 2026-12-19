import React, { useState } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import type { ProgressState } from '../hooks/useProgress';
import { useLanguage } from '../utils/i18n';

interface QuizzesViewProps {
  progress: ProgressState;
  onOpenLesson: (letter: string) => void;
  onResetProgress: () => void;
}

export const QuizzesView: React.FC<QuizzesViewProps> = ({
  progress,
  onOpenLesson,
  onResetProgress,
}) => {
  const { t } = useLanguage();
  const [confirmReset, setConfirmReset] = useState(false);

  const attempted = Object.keys(progress.quizScores).length;
  const totalCorrect = Object.values(progress.quizScores).reduce((sum, s) => sum + s.best, 0);
  const totalPossible = Object.values(progress.quizScores).reduce((sum, s) => sum + s.total, 0);
  const accuracy = totalPossible > 0 ? Math.round((totalCorrect / totalPossible) * 100) : 0;

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#CFE0F0] dark:border-[#243552] pb-6">
        <div className="space-y-2">
          <div className="text-xs font-medium text-[#0F5132] dark:text-emerald-400">
            Saved locally in your browser via localStorage
          </div>
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-100"
          >
            <BilingualText
              text={UI.navQuizzes}
              layout="inline"
              as="span"
              knClassName="text-2xl text-slate-500 dark:text-slate-400 font-normal"
            />
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            Track your best understanding score across all 26 A–Z modules. Open any letter to take or retake its bilingual quiz.
          </p>
        </div>

        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(UI.resetProgress)}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 text-xs font-medium text-white bg-[#991B1B] hover:bg-[#7F1D1D] rounded-lg cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mastery Summary Strip */}
      <section className="grid grid-cols-3 border border-[#CFE0F0] dark:border-[#243552] rounded-xl bg-white dark:bg-[#111A2E] overflow-hidden">
        <div className="p-5 border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Modules Attempted</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {attempted}/{LESSONS.length}
          </div>
        </div>
        <div className="p-5 border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Best Correct Answers</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-[#0F5132] dark:text-emerald-400">
            {totalCorrect}/{totalPossible || 0}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">Average Accuracy</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {accuracy}%
          </div>
        </div>
      </section>

      {/* Module Quiz Ledger */}
      <div className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#CFE0F0] dark:border-[#243552] bg-[#F2F7FD] dark:bg-[#17233A] text-xs font-semibold text-slate-700 dark:text-slate-200">
              <th className="px-4 py-3">Module</th>
              <th className="px-4 py-3 hidden sm:table-cell">Questions</th>
              <th className="px-4 py-3">Best Score</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
            {LESSONS.map((lesson) => {
              const score = progress.quizScores[lesson.letter];
              return (
                <tr key={lesson.letter} className="hover:bg-[#F2F7FD]/80 dark:hover:bg-[#17233A]/70">
                  <td className="px-4 py-3.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400">{lesson.letter}</span>
                      <BilingualText
                        text={lesson.title}
                        className="text-sm font-medium text-slate-900 dark:text-slate-100"
                        knClassName="text-xs text-slate-500 dark:text-slate-400 font-normal"
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden sm:table-cell font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    {lesson.quiz.length}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs tabular-nums">
                    {score ? (
                      <span className={score.best >= Math.ceil(score.total * 0.5) ? 'text-[#0F5132] dark:text-emerald-400 font-semibold' : 'text-amber-800 dark:text-amber-400 font-semibold'}>
                        {score.best}/{score.total} ({score.attempts} {score.attempts === 1 ? 'try' : 'tries'})
                      </span>
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500">Not attempted</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.letter)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>{score ? 'Review' : 'Start Quiz'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
