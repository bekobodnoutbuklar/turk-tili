export type Language = "uz" | "tr" | "en";

export type Level = "A1" | "A2" | "B1" | "B2" | "C1";

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1"];

export const LEVEL_ORDER: Record<Level, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
};

export type ContentStrings = Record<Exclude<Language, "tr">, string> & { tr?: string };

export interface Lesson {
  id: string;
  level: Level;
  module?: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  content: Record<Language, string>;
  examples: Array<{
    turkish: string;
    translation: ContentStrings;
  }>;
  exercises: Exercise[];
  quiz?: Quiz;
  order: number;
  estimatedMinutes: number;
}

export interface Exercise {
  id: string;
  type: "fill-blank" | "translation" | "matching" | "multiple-choice" | "true-false" | "ordering";
  prompt: Record<Language, string>;
  options?: string[];
  correctAnswer: string | string[];
  explanation?: Record<Language, string>;
}

export interface Quiz {
  id: string;
  title: Record<Language, string>;
  questions: QuizQuestion[];
}

export type QuestionType =
  | "multiple-choice"
  | "true-false"
  | "ordering"
  | "translation"
  | "listening";

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  level: Level;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  prompt: Record<Language, string>;
  turkishText?: string;
  audioUrl?: string;
  options?: string[]; // for multiple-choice
  correctAnswer: string;
  correctAnswers?: string[]; // for ordering/multiple
  translation: Record<Language, string>; // uzbek/english meaning of prompt
  explanation: Record<Language, string>;
  points: number;
}

export interface VocabularyEntry {
  id: string;
  turkish: string;
  uzbek: string;
  english: string;
  category: string;
  level: Level;
  example?: string;
  exampleTranslation?: ContentStrings;
  audioUrl?: string;
}

export interface UserProgress {
  userId: string | null; // null = guest
  language: Language;
  level: Level;
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  dailyGoalMinutes: number;
  dailyGoalProgressMinutes: number;
  completedLessons: Record<string, boolean>; // lessonId -> true
  lessonScores: Record<string, number>; // lessonId -> best score 0-100
  testHistory: TestAttempt[];
  favoriteWords: string[]; // vocabulary ids
  recentlySearched: string[];
  achievements: string[]; // badge ids
  settings: UserSettings;
}

export interface UserSettings {
  notifications: boolean;
  soundEnabled: boolean;
  autoPlayAudio: boolean;
}

export interface TestAttempt {
  id: string;
  level: Level;
  topic: string;
  questionCount: number;
  score: number;
  correct: number;
  incorrect: number;
  percentage: number;
  timeSpentSeconds: number;
  completedAt: string;
  answers: TestAnswer[];
}

export interface TestAnswer {
  questionId: string;
  selectedAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  timeSpentSeconds: number;
}

export interface Achievement {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  xpReward: number;
  condition: (progress: UserProgress) => boolean;
}

export interface DailyTask {
  id: string;
  type: "words" | "grammar" | "quiz" | "review";
  title: Record<Language, string>;
  completed: boolean;
  xp: number;
}

export interface WeeklyActivity {
  day: string;
  minutes: number;
  xp: number;
}
