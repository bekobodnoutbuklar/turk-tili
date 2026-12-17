"use client";

import React, { createContext, useContext, useEffect, useReducer, useCallback } from "react";
import type { UserProgress, UserSettings, Language, Level, TestAttempt } from "@/types";
import { loadProgress, saveProgress, DEFAULTS } from "@/lib/progress";

interface ProgressContextValue {
  progress: UserProgress;
  updateProgress: (updates: Partial<UserProgress>) => void;
  setLanguage: (lang: Language) => void;
  setLevel: (level: Level) => void;
  addXp: (amount: number) => void;
  markLessonComplete: (lessonId: string, score?: number) => void;
  addTestAttempt: (attempt: TestAttempt) => void;
  toggleFavorite: (wordId: string) => void;
  setDailyGoalProgress: (minutes: number) => void;
  resetProgress: () => void;
  settings: UserSettings;
  updateSettings: (settings: Partial<UserSettings>) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer((prev: UserProgress, next: Partial<UserProgress>): UserProgress => {
    const updated = { ...prev, ...next };
    if (next.settings) updated.settings = { ...prev.settings, ...next.settings };
    saveProgress(updated);
    return updated;
  }, loadProgress() as UserProgress);

  useEffect(() => {
    const stored = loadProgress();
    if (stored.language !== state.language) {
      dispatch({ language: stored.language });
    }
  }, []);

  const updateProgress = useCallback((updates: Partial<UserProgress>) => dispatch(updates), []);
  const setLanguage = useCallback((lang: Language) => dispatch({ language: lang }), []);
  const setLevel = useCallback((level: Level) => dispatch({ level }), []);
  const addXp = useCallback((amount: number) => dispatch({ xp: state.xp + amount }), [state.xp]);
  const markLessonComplete = useCallback(
    (lessonId: string, score?: number) => {
      const completed = { ...state.completedLessons, [lessonId]: true };
      const scores = score != null ? { ...state.lessonScores, [lessonId]: score } : state.lessonScores;
      dispatch({ completedLessons: completed, lessonScores: scores });
    },
    [state.completedLessons, state.lessonScores],
  );
  const addTestAttempt = useCallback(
    (attempt: TestAttempt) => {
      const history = [attempt, ...state.testHistory].slice(0, 50);
      dispatch({ testHistory: history });
    },
    [state.testHistory],
  );
  const toggleFavorite = useCallback((wordId: string) => {
    const favs = state.favoriteWords.includes(wordId)
      ? state.favoriteWords.filter((id) => id !== wordId)
      : [...state.favoriteWords, wordId];
    dispatch({ favoriteWords: favs });
  }, [state.favoriteWords]);
  const setDailyGoalProgress = useCallback((minutes: number) => {
    dispatch({ dailyGoalProgressMinutes: state.dailyGoalProgressMinutes + minutes });
  }, [state.dailyGoalProgressMinutes]);
  const resetProgress = useCallback(() => dispatch(DEFAULTS), []);
  const updateSettings = useCallback((settings: Partial<UserSettings>) => dispatch({ settings: { ...state.settings, ...settings } }), [state.settings]);

  return (
    <ProgressContext.Provider value={{
      progress: state,
      updateProgress,
      setLanguage,
      setLevel,
      addXp,
      markLessonComplete,
      addTestAttempt,
      toggleFavorite,
      setDailyGoalProgress,
      resetProgress,
      settings: state.settings,
      updateSettings,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
