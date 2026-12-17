import type { UserProgress, UserSettings, Language, Level } from "@/types";

const STORAGE_KEY = "turkcha:progress";
const DEFAULTS: UserProgress = {
  userId: null,
  language: "uz",
  level: "A1",
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  dailyGoalMinutes: 15,
  dailyGoalProgressMinutes: 0,
  completedLessons: {},
  lessonScores: {},
  testHistory: [],
  favoriteWords: [],
  recentlySearched: [],
  achievements: [],
  settings: {
    notifications: true,
    soundEnabled: true,
    autoPlayAudio: false,
  },
};

function loadProgress(): UserProgress {
  if (typeof window === "undefined") return { ...DEFAULTS };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return { ...DEFAULTS, ...parsed, settings: { ...DEFAULTS.settings, ...parsed.settings } };
  } catch {
    return { ...DEFAULTS };
  }
}

function saveProgress(progress: UserProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export { loadProgress, saveProgress, DEFAULTS, STORAGE_KEY };
export type { UserProgress, UserSettings, Language, Level };
