import { Habit, HabitCompletion, DailyStats, WeeklyStats, MoodEntry } from "@prisma/client";

// Extended types with relations
export type HabitWithCompletions = Habit & {
  completions: HabitCompletion[];
};

export type HabitWithStats = Habit & {
  completions: HabitCompletion[];
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
  totalCompletions: number;
};

// API response types
export type ApiResponse<T> = {
  data?: T;
  error?: string;
  message?: string;
};

// Dashboard stat types
export type OverviewStats = {
  currentStreak: number;
  longestStreak: number;
  todayCompleted: number;
  todayTotal: number;
  todayPercentage: number;
  weekCompleted: number;
  weekTotal: number;
  weekPercentage: number;
  totalHabits: number;
  level: number;
  xp: number;
  xpForNext: number;
  xpProgress: number;
};

export type WeeklyData = {
  day: string;
  date: string;
  completed: number;
  total: number;
  percentage: number;
};

export type MonthlyData = {
  date: string;
  completed: number;
  total: number;
  percentage: number;
};

export type HeatmapData = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // 0 = none, 4 = max
};

export type HabitRanking = {
  id: string;
  name: string;
  icon: string;
  color: string;
  completionRate: number;
  totalCompletions: number;
};

export type StreakInfo = {
  current: number;
  longest: number;
  lastCompleted: string | null;
  isActiveToday: boolean;
};

// UI state types
export type ModalType = "addHabit" | "editHabit" | "deleteHabit" | "moodEntry" | null;

export type DateRange = {
  start: Date;
  end: Date;
};

export type ChartTimeframe = "week" | "month" | "quarter" | "year";

// Re-export Prisma types for convenience
export type { Habit, HabitCompletion, DailyStats, WeeklyStats, MoodEntry };
