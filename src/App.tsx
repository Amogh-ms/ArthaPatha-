import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageProvider, useLanguage } from './utils/i18n';
import { LESSON_BY_LETTER } from './data/lessons';
import { UI } from './data/uiStrings';
import type { LanguageMode } from './data/schema';
import { useProgress } from './hooks/useProgress';
import { SyllabusView } from './components/SyllabusView';
import { LessonView } from './components/LessonView';
import { GlossaryView } from './components/GlossaryView';
import { CalculatorsView } from './components/CalculatorsView';
import { SimulatorView } from './components/SimulatorView';
import { QuizzesView } from './components/QuizzesView';
import { ComplianceFooter } from './components/ComplianceFooter';

type RouteView = 'syllabus' | 'lesson' | 'glossary' | 'calculators' | 'simulator' | 'quizzes';

function AppShell() {
  const { lang, setLang, t } = useLanguage();
  const {
    progress,
    toggleLessonComplete,
    toggleCheckItem,
    recordQuizScore,
    setLastVisited,
    resetProgress,
  } = useProgress();

  const [view, setView] = useState<RouteView>('syllabus');
  const [activeLetter, setActiveLetter] = useState<string>('A');
  const [glossaryHighlight, setGlossaryHighlight] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
      {/* Strict 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => navigate('syllabus')}
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ArthaPatha
          </button>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Primary">
            {(
              [
                ['syllabus', 'Syllabus'],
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
                      ? 'text-[#0F5132] border-[#0F5132]'
                      : 'border-transparent hover:text-slate-900'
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
              className="hidden sm:inline-flex px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hasProgress ? t(UI.continueLearning) : t(UI.startModuleA)}
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-5 py-4 space-y-2 shadow-sm">
            {(
              [
                ['syllabus', 'Syllabus'],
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
                  view === key ? 'text-[#0F5132]' : 'text-slate-700'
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
        {/* Inline Workspace Language Toolbar (Keeps Top Bar cleanly 3-zone and mobile sticky height minimal) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
          <div className="text-xs text-slate-500">
            <span>Reading language</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span lang="kn" className="leading-[1.8]">ಓದುವ ಭಾಷೆ</span>
          </div>

          <div
            role="group"
            aria-label="Language mode"
            className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-lg"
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
                    ? 'bg-[#0F5132] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {view === 'syllabus' && (
          <SyllabusView
            progress={progress}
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
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
