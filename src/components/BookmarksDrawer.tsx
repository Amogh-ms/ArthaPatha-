import React, { useEffect, useState } from 'react';
import { ArrowRight, Bookmark, BookOpen, Trash2, X } from 'lucide-react';
import { LESSON_BY_LETTER } from '../data/lessons';
import { GLOSSARY_BY_ID, GLOSSARY_CATEGORY_LABELS } from '../data/glossary';
import { BilingualText } from './BilingualText';
import { useLanguage } from '../utils/i18n';
import type { BookmarksState } from '../hooks/useBookmarks';

interface BookmarksDrawerProps {
  open: boolean;
  onClose: () => void;
  bookmarks: BookmarksState;
  onOpenLesson: (letter: string) => void;
  onOpenGlossaryTerm: (termId: string) => void;
  onRemoveLesson: (letter: string) => void;
  onRemoveGlossary: (termId: string) => void;
  onClearAll: () => void;
}

type DrawerTab = 'all' | 'lessons' | 'glossary';

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  open,
  onClose,
  bookmarks,
  onOpenLesson,
  onOpenGlossaryTerm,
  onRemoveLesson,
  onRemoveGlossary,
  onClearAll,
}) => {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<DrawerTab>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmClear(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedLessons = bookmarks.lessonLetters
    .map((letter) => LESSON_BY_LETTER[letter])
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const savedTerms = bookmarks.glossaryTermIds
    .map((id) => GLOSSARY_BY_ID[id])
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const totalCount = savedLessons.length + savedTerms.length;
  const showLessons = tab === 'all' || tab === 'lessons';
  const showTerms = tab === 'all' || tab === 'glossary';

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Saved bookmarks">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close bookmarks drawer"
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/65 backdrop-blur-[1px] cursor-pointer"
      />

      {/* Panel */}
      <aside className="relative z-10 w-full max-w-md h-full bg-white dark:bg-[#111A2E] border-l border-[#CFE0F0] dark:border-[#243552] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
              <Bookmark className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 fill-current shrink-0" aria-hidden="true" />
              <span>{lang === 'kn' ? 'ಉಳಿಸಿದ ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳು' : 'Saved Bookmarks'}</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                ({totalCount})
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {lang === 'kn'
                ? 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ'
                : 'Stored locally in your browser via localStorage'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bookmarks"
            className="p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-[#DCE9F5] dark:hover:bg-[#243552] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="px-5 py-3 border-b border-[#DCE9F5] dark:border-[#1E2E47] flex items-center justify-between gap-2 shrink-0">
          <div className="inline-flex items-center p-1 bg-[#DCE9F5] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] rounded-lg">
            {(
              [
                ['all', `All (${totalCount})`],
                ['lessons', `Lessons (${savedLessons.length})`],
                ['glossary', `Glossary (${savedTerms.length})`],
              ] as [DrawerTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  tab === key
                    ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6 bg-[#EBF4FC]/45 dark:bg-[#0B1220]/70">
          {totalCount === 0 ? (
            <div className="py-16 px-4 text-center space-y-3">
              <div className="w-11 h-11 mx-auto rounded-full bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#0F5132] dark:text-emerald-400" aria-hidden="true" />
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {lang === 'kn' ? 'ಇನ್ನೂ ಯಾವುದೇ ಬುಕ್‌ಮಾರ್ಕ್ ಇಲ್ಲ' : 'No bookmarks saved yet'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                {lang === 'kn'
                  ? 'ಪಾಠಗಳನ್ನು ಅಥವಾ ಶಬ್ದಕೋಶ ಪದಗಳನ್ನು ತ್ವರಿತವಾಗಿ ಮರಳಿ ಓದಲು ಬುಕ್‌ಮಾರ್ಕ್ ಐಕಾನ್ ಒತ್ತಿ.'
                  : 'Click the bookmark icon on any A–Z lesson card, inside a lesson, or on any glossary term to save it here for quick revision.'}
              </p>
            </div>
          ) : (
            <>
              {/* Saved Lessons */}
              {showLessons && (
                <section className="space-y-2.5">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
                    <span>{lang === 'kn' ? 'ಉಳಿಸಿದ ಪಾಠಗಳು' : 'Saved Lessons'}</span>
                    <span className="font-mono tabular-nums">{savedLessons.length}</span>
                  </div>

                  {savedLessons.length === 0 ? (
                    <div className="p-4 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'kn' ? 'ಯಾವುದೇ ಪಾಠಗಳನ್ನು ಉಳಿಸಿಲ್ಲ.' : 'No lessons bookmarked yet.'}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {savedLessons.map((lesson) => (
                        <div
                          key={lesson.letter}
                          className="p-3.5 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] flex items-start justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onOpenLesson(lesson.letter);
                              onClose();
                            }}
                            className="flex-1 text-left min-w-0 cursor-pointer group"
                          >
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono text-sm font-semibold text-[#0F5132] dark:text-emerald-400">
                                {lesson.letter}
                              </span>
                              <BilingualText
                                text={lesson.title}
                                className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0F5132] dark:group-hover:text-emerald-400"
                                knClassName="text-xs text-slate-500 dark:text-slate-400 font-normal"
                              />
                            </div>
                            <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#0F5132] dark:text-emerald-400">
                              <span>{lesson.readMinutes} min · Open lesson</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => onRemoveLesson(lesson.letter)}
                            aria-label={`Remove lesson ${lesson.letter} bookmark`}
                            title="Remove bookmark"
                            className="p-1.5 rounded-md text-slate-400 hover:text-[#991B1B] dark:hover:text-rose-400 hover:bg-red-50 dark:hover:bg-rose-950/40 shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Saved Glossary Terms */}
              {showTerms && (
                <section className="space-y-2.5">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
                    <span>{lang === 'kn' ? 'ಉಳಿಸಿದ ಶಬ್ದಕೋಶ ಪದಗಳು' : 'Saved Glossary Terms'}</span>
                    <span className="font-mono tabular-nums">{savedTerms.length}</span>
                  </div>

                  {savedTerms.length === 0 ? (
                    <div className="p-4 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'kn' ? 'ಯಾವುದೇ ಶಬ್ದಕೋಶ ಪದಗಳನ್ನು ಉಳಿಸಿಲ್ಲ.' : 'No glossary terms bookmarked yet.'}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {savedTerms.map((item) => (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] flex items-start justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onOpenGlossaryTerm(item.id);
                              onClose();
                            }}
                            className="flex-1 text-left min-w-0 cursor-pointer group"
                          >
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">
                              {GLOSSARY_CATEGORY_LABELS[item.category].en}
                            </div>
                            <BilingualText
                              text={item.term}
                              className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0F5132] dark:group-hover:text-emerald-400"
                              knClassName="text-xs text-[#0F5132] dark:text-emerald-400 font-medium"
                            />
                            <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#0F5132] dark:text-emerald-400">
                              <span>Jump to glossary</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => onRemoveGlossary(item.id)}
                            aria-label={`Remove ${item.term.en} bookmark`}
                            title="Remove bookmark"
                            className="p-1.5 rounded-md text-slate-400 hover:text-[#991B1B] dark:hover:text-rose-400 hover:bg-red-50 dark:hover:bg-rose-950/40 shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {totalCount > 0 && (
          <div className="px-5 py-3.5 bg-white dark:bg-[#111A2E] border-t border-[#CFE0F0] dark:border-[#243552] flex items-center justify-between gap-3 shrink-0">
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#991B1B] dark:hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'kn' ? 'ಎಲ್ಲಾ ಅಳಿಸಿ' : 'Clear all bookmarks'}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-white bg-[#991B1B] hover:bg-[#7F1D1D] rounded-md cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] rounded-md cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] hover:bg-[#DCE9F5] dark:hover:bg-[#243552] rounded-md cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
