import { useState } from 'react';
import { Bookmark, Menu, Moon, Sun, X } from 'lucide-react';
import { LanguageProvider, useLanguage } from './utils/i18n';
import { ThemeProvider, useTheme } from './utils/theme';
import { LESSON_BY_LETTER } from './data/lessons';
import { UI } from './data/uiStrings';
import type { LanguageMode } from './data/schema';
import { useProgress } from './hooks/useProgress';
import { useBookmarks } from './hooks/useBookmarks';
import { HomeView } from './components/HomeView';
import { SyllabusView } from './components/SyllabusView';
import { LessonView } from './components/LessonView';
import { GlossaryView } from './components/GlossaryView';
import { CalculatorsView } from './components/CalculatorsView';
import { SimulatorView } from './components/SimulatorView';
import { QuizzesView } from './components/QuizzesView';
import { ComplianceFooter } from './components/ComplianceFooter';
import { AiChatWidget } from './components/AiChatWidget';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { BrandLogo } from './components/BrandLogo';
import { MarketIndicesSection } from './components/MarketIndicesSection';

type RouteView = 'home' | 'syllabus' | 'indices' | 'lesson' | 'glossary' | 'calculators' | 'simulator' | 'quizzes';

function AppShell() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const {
    progress,
    toggleLessonComplete,
    toggleCheckItem,
    recordQuizScore,
    setLastVisited,
    resetProgress,
  } = useProgress();

  const {
    bookmarks,
    totalCount: bookmarksCount,
    isLessonBookmarked,
    toggleLessonBookmark,
    toggleGlossaryBookmark,
    clearAllBookmarks,
  } = useBookmarks();

  const [view, setView] = useState<RouteView>('home');
  const [activeLetter, setActiveLetter] = useState<string>('A');
  const [glossaryHighlight, setGlossaryHighlight] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);

  const openLesson = (letter: string) => {
    setActiveLetter(letter);
    setLastVisited(letter);
    setView('lesson');
    setMobileMenuOpen(false);
  };

  const openGlossaryTerm = (termId: string) => {
    setGlossaryHighlight(termId);
    setView('glossary');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (next: RouteView) => {
    setView(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeLesson = LESSON_BY_LETTER[activeLetter] || LESSON_BY_LETTER.A;
  const hasProgress = progress.completedLessons.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#EBF4FC] text-[#0F172A] dark:bg-[#0B1220] dark:text-[#F1F5F9] transition-colors">
      {/* Strict 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-[#111A2E]/95 backdrop-blur-xs border-b border-[#CFE0F0] dark:border-[#243552] transition-colors print:hidden">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo + wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            style={{ fontFamily: 'var(--font-display)' }}
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BrandLogo size="md" />
            <span>ArthaPatha</span>
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300" aria-label="Primary">
            {(
              [
                ['home', 'Home'],
                ['syllabus', 'Syllabus'],
                ['indices', 'Indices'],
                ['glossary', 'Glossary'],
                ['calculators', 'Calculators'],
                ['simulator', 'Simulator'],
                ['quizzes', 'Quizzes'],
              ] as [RouteView, string][]
            ).map(([key, label]) => {
              const isActive = view === key || (view === 'lesson' && key === 'syllabus');
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => navigate(key)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0F5132] dark:text-emerald-400 border-[#0F5132] dark:border-emerald-400'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openLesson(hasProgress ? progress.lastVisitedLetter : 'A')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hasProgress ? t(UI.continueLearning) : t(UI.startModuleA)}
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#111A2E] border-b border-[#CFE0F0] dark:border-[#243552] px-5 py-4 space-y-2 shadow-sm">
            {(
              [
                ['home', 'Home'],
                ['syllabus', 'Syllabus'],
                ['indices', 'Indices'],
                ['glossary', 'Glossary'],
                ['calculators', 'Calculators'],
                ['simulator', 'Simulator'],
                ['quizzes', 'Quizzes'],
              ] as [RouteView, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => navigate(key)}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  view === key
                    ? 'text-[#0F5132] dark:text-emerald-400'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-6">
        {/* Inline Workspace Toolbar: Language Switcher + Dark Theme Toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CFE0F0] dark:border-[#243552] print:hidden">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            <span>Reading language</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span lang="kn" className="leading-[1.8]">ಓದುವ ಭಾಷೆ</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Language mode"
              className="inline-flex items-center p-1 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-lg"
            >
              {(
                [
                  ['en', 'English'],
                  ['kn', 'ಕನ್ನಡ'],
                  ['both', 'Both · ಎರಡೂ'],
                ] as [LanguageMode, string][]
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLang(mode)}
                  lang={mode === 'kn' ? 'kn' : 'en'}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === mode
                      ? 'bg-[#0F5132] dark:bg-emerald-600 text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setBookmarksOpen(true)}
              aria-label={`Open saved bookmarks (${bookmarksCount})`}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                bookmarksCount > 0
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-[#0F5132] dark:text-emerald-300 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50'
                  : 'bg-white dark:bg-[#111A2E] border-[#CFE0F0] dark:border-[#243552] text-slate-700 dark:text-slate-200 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A]'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${bookmarksCount > 0 ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{lang === 'kn' ? 'ಉಳಿಸಿದವು' : 'Bookmarks'}</span>
              {bookmarksCount > 0 && (
                <span className="font-mono text-[11px] tabular-nums">({bookmarksCount})</span>
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] text-slate-700 dark:text-slate-200 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  <span>{lang === 'kn' ? 'ಬೆಳಕು' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                  <span>{lang === 'kn' ? 'ಕತ್ತಲೆ' : 'Dark'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {view === 'home' && (
          <HomeView
            progress={progress}
            bookmarksCount={bookmarksCount}
            onOpenLesson={openLesson}
            onNavigate={(next) => navigate(next)}
            onOpenBookmarks={() => setBookmarksOpen(true)}
            onOpenIndices={() => navigate('indices')}
          />
        )}

        {view === 'indices' && <MarketIndicesSection standalone />}

        {view === 'syllabus' && (
          <SyllabusView
            progress={progress}
            bookmarkedLessons={bookmarks.lessonLetters}
            onToggleBookmark={toggleLessonBookmark}
            onOpenLesson={openLesson}
            onOpenSimulator={() => navigate('simulator')}
            onOpenGlossary={() => {
              setGlossaryHighlight(null);
              navigate('glossary');
            }}
          />
        )}

        {view === 'lesson' && (
          <LessonView
            lesson={activeLesson}
            progress={progress}
            isBookmarked={isLessonBookmarked(activeLesson.letter)}
            onToggleBookmark={() => toggleLessonBookmark(activeLesson.letter)}
            onBack={() => navigate('syllabus')}
            onOpenLesson={openLesson}
            onOpenGlossaryTerm={openGlossaryTerm}
            onToggleComplete={toggleLessonComplete}
            onToggleCheckItem={toggleCheckItem}
            onRecordQuizScore={recordQuizScore}
          />
        )}

        {view === 'glossary' && (
          <GlossaryView
            highlightTermId={glossaryHighlight}
            onClearHighlight={() => setGlossaryHighlight(null)}
            bookmarkedTermIds={bookmarks.glossaryTermIds}
            onToggleBookmark={toggleGlossaryBookmark}
          />
        )}

        {view === 'calculators' && <CalculatorsView />}

        {view === 'simulator' && <SimulatorView />}

        {view === 'quizzes' && (
          <QuizzesView
            progress={progress}
            onOpenLesson={openLesson}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      <ComplianceFooter />
      <BookmarksDrawer
        open={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        bookmarks={bookmarks}
        onOpenLesson={openLesson}
        onOpenGlossaryTerm={openGlossaryTerm}
        onRemoveLesson={toggleLessonBookmark}
        onRemoveGlossary={toggleGlossaryBookmark}
        onClearAll={clearAllBookmarks}
      />
      <AiChatWidget />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
