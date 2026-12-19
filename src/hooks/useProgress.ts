import { useState, useEffect, useCallback } from 'react';

export interface ProgressState {
  completedLessons: string[];
  checkedItems: Record<string, boolean>; // key: `${letter}:${index}`
  quizScores: Record<string, { best: number; total: number; attempts: number }>;
  lastVisitedLetter: string;
}

const STORAGE_KEY = 'arthapatha_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedLessons: [],
  checkedItems: {},
  quizScores: {},
  lastVisitedLetter: 'A',
};

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        return {
          completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
          checkedItems: parsed.checkedItems && typeof parsed.checkedItems === 'object' ? parsed.checkedItems : {},
          quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
          lastVisitedLetter: typeof parsed.lastVisitedLetter === 'string' ? parsed.lastVisitedLetter : 'A',
        };
      }
    } catch {
      // ignore storage failure
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage failure
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((letter: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(letter);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((l) => l !== letter)
          : [...prev.completedLessons, letter],
      };
    });
  }, []);

  const toggleCheckItem = useCallback((letter: string, idx: number) => {
    const key = `${letter}:${idx}`;
    setProgress((prev) => ({
      ...prev,
      checkedItems: {
        ...prev.checkedItems,
        [key]: !prev.checkedItems[key],
      },
    }));
  }, []);

  const recordQuizScore = useCallback((letter: string, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.quizScores[letter];
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [letter]: {
            best: existing ? Math.max(existing.best, score) : score,
            total,
            attempts: existing ? existing.attempts + 1 : 1,
          },
        },
      };
    });
  }, []);

  const setLastVisited = useCallback((letter: string) => {
    setProgress((prev) => (prev.lastVisitedLetter === letter ? prev : { ...prev, lastVisitedLetter: letter }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    toggleLessonComplete,
    toggleCheckItem,
    recordQuizScore,
    setLastVisited,
    resetProgress,
  };
}
