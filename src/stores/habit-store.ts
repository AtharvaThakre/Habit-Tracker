import { create } from "zustand";
import type { Habit, HabitCompletion } from "@/types";

interface HabitState {
  habits: Habit[];
  completions: Map<string, HabitCompletion>; // key: `${habitId}-${dateStr}`
  todayDate: string;

  // Actions
  setHabits: (habits: Habit[]) => void;
  addHabit: (habit: Habit) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  removeHabit: (id: string) => void;

  setCompletions: (completions: HabitCompletion[]) => void;
  toggleCompletion: (habitId: string, date: string, completed: boolean) => void;
  isCompleted: (habitId: string, date: string) => boolean;

  // Computed
  getTodayCompletedCount: () => number;
  getTodayTotalCount: () => number;
  getTodayPercentage: () => number;
}

function getCompletionKey(habitId: string, date: string): string {
  return `${habitId}-${date}`;
}

function getTodayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  completions: new Map(),
  todayDate: getTodayStr(),

  setHabits: (habits) => set({ habits }),

  addHabit: (habit) =>
    set((state) => ({ habits: [...state.habits, habit] })),

  updateHabit: (id, updates) =>
    set((state) => ({
      habits: state.habits.map((h) =>
        h.id === id ? { ...h, ...updates } : h
      ),
    })),

  removeHabit: (id) =>
    set((state) => ({
      habits: state.habits.filter((h) => h.id !== id),
    })),

  setCompletions: (completions) => {
    const map = new Map<string, HabitCompletion>();
    completions.forEach((c) => {
      const dateVal = c.date;
      const dateStr =
        typeof dateVal === "string"
          ? (dateVal as string).split("T")[0]
          : new Date(dateVal).toISOString().split("T")[0];
      map.set(getCompletionKey(c.habitId, dateStr), c);
    });
    set({ completions: map });
  },

  toggleCompletion: (habitId, date, completed) =>
    set((state) => {
      const newMap = new Map(state.completions);
      const key = getCompletionKey(habitId, date);
      if (completed) {
        newMap.set(key, {
          id: `temp-${Date.now()}`,
          habitId,
          userId: "",
          date: new Date(date),
          completed: true,
          note: null,
          createdAt: new Date(),
        });
      } else {
        newMap.delete(key);
      }
      return { completions: newMap };
    }),

  isCompleted: (habitId, date) => {
    const key = getCompletionKey(habitId, date);
    return get().completions.has(key);
  },

  getTodayCompletedCount: () => {
    const { habits, todayDate } = get();
    const activeHabits = habits.filter((h) => !h.isArchived);
    return activeHabits.filter((h) =>
      get().isCompleted(h.id, todayDate)
    ).length;
  },

  getTodayTotalCount: () => {
    return get().habits.filter((h) => !h.isArchived).length;
  },

  getTodayPercentage: () => {
    const total = get().getTodayTotalCount();
    if (total === 0) return 0;
    return Math.round((get().getTodayCompletedCount() / total) * 100);
  },
}));
