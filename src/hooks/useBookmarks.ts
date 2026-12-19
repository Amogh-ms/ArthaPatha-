import { useCallback, useEffect, useState } from 'react';

const BOOKMARKS_STORAGE_KEY = 'arthapatha_bookmarks_v1';

export interface BookmarksState {
  lessonLetters: string[];
  glossaryTermIds: string[];
}

const DEFAULT_BOOKMARKS: BookmarksState = {
  lessonLetters: [],
  glossaryTermIds: [],
};

function readInitialBookmarks(): BookmarksState {
  try {
    const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return DEFAULT_BOOKMARKS;
    const parsed = JSON.parse(raw) as Partial<BookmarksState>;
    const lessonLetters = Array.isArray(parsed.lessonLetters)
      ? Array.from(new Set(parsed.lessonLetters.filter((x): x is string => typeof x === 'string' && x.length > 0)))
      : [];
    const glossaryTermIds = Array.isArray(parsed.glossaryTermIds)
      ? Array.from(new Set(parsed.glossaryTermIds.filter((x): x is string => typeof x === 'string' && x.length > 0)))
      : [];
    return { lessonLetters, glossaryTermIds };
  } catch {
    return DEFAULT_BOOKMARKS;
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarksState>(readInitialBookmarks);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore storage quota or privacy-mode errors
    }
  }, [bookmarks]);

  const toggleLessonBookmark = useCallback((letter: string) => {
    setBookmarks((prev) => {
      const exists = prev.lessonLetters.includes(letter);
      return {
        ...prev,
        lessonLetters: exists
          ? prev.lessonLetters.filter((l) => l !== letter)
          : [...prev.lessonLetters, letter],
      };
    });
  }, []);

  const toggleGlossaryBookmark = useCallback((termId: string) => {
    setBookmarks((prev) => {
      const exists = prev.glossaryTermIds.includes(termId);
      return {
        ...prev,
        glossaryTermIds: exists
          ? prev.glossaryTermIds.filter((id) => id !== termId)
          : [...prev.glossaryTermIds, termId],
      };
    });
  }, []);

  const clearAllBookmarks = useCallback(() => {
    setBookmarks(DEFAULT_BOOKMARKS);
  }, []);

  const isLessonBookmarked = useCallback(
    (letter: string) => bookmarks.lessonLetters.includes(letter),
    [bookmarks.lessonLetters]
  );

  const isGlossaryBookmarked = useCallback(
    (termId: string) => bookmarks.glossaryTermIds.includes(termId),
    [bookmarks.glossaryTermIds]
  );

  const totalCount = bookmarks.lessonLetters.length + bookmarks.glossaryTermIds.length;

  return {
    bookmarks,
    totalCount,
    isLessonBookmarked,
    isGlossaryBookmarked,
    toggleLessonBookmark,
    toggleGlossaryBookmark,
    clearAllBookmarks,
  };
}
