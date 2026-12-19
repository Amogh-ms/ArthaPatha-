import { COMPLETE_LESSONS } from './lessonsComplete';
import { OVERVIEW_LESSONS } from './lessonsOverview';
import type { Lesson } from './schema';

export const LESSONS: Lesson[] = [...COMPLETE_LESSONS, ...OVERVIEW_LESSONS].sort((a, b) =>
  a.letter.localeCompare(b.letter)
);

export const LESSON_BY_LETTER: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((lesson) => [lesson.letter, lesson])
);
