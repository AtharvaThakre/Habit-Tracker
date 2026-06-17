"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useHabitStore } from "@/stores/habit-store";
import { useUIStore } from "@/stores/ui-store";
import type { Habit, HabitCompletion } from "@/types";
import type { CreateHabitInput, UpdateHabitInput } from "@/lib/validations";

// ============ HABITS ============

export function useHabits() {
  const setHabits = useHabitStore((s) => s.setHabits);

  return useQuery({
    queryKey: ["habits"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/habits");
        if (!res.ok) throw new Error("Failed to fetch habits");
        const json = await res.json();
        setHabits(json.data);
        return json.data as Habit[];
      } catch (err) {
        console.warn("Using mock habits (API failed)");
        const { MOCK_HABITS } = await import("@/lib/mock-data");
        setHabits(MOCK_HABITS as any);
        return MOCK_HABITS as any as Habit[];
      }
    },
  });
}

export function useCreateHabit() {
  const queryClient = useQueryClient();
  const addHabit = useHabitStore((s) => s.addHabit);
  const addToast = useUIStore((s) => s.addToast);

  return useMutation({
    mutationFn: async (data: CreateHabitInput) => {
      const res = await fetch("/api/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create habit");
      const json = await res.json();
      return json.data as Habit;
    },
    onSuccess: (habit) => {
      addHabit(habit);
      queryClient.invalidateQueries({ queryKey: ["habits"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      addToast({
        type: "success",
        title: "Habit created!",
        message: `"${habit.name}" added to your habits`,
        duration: 3000,
      });
    },
    onError: () => {
      addToast({
        type: "error",
        title: "Failed to create habit",
        duration: 3000,
      });
    },
  });
}

export function useUpdateHabit() {
  const queryClient = useQueryClient();
  const updateHabit = useHabitStore((s) => s.updateHabit);

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateHabitInput }) => {
      const res = await fetch(`/api/habits/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update habit");
      const json = await res.json();
      return json.data as Habit;
    },
    onSuccess: (habit) => {
      updateHabit(habit.id, habit);
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });
}

export function useDeleteHabit() {
  const queryClient = useQueryClient();
  const removeHabit = useHabitStore((s) => s.removeHabit);
  const addToast = useUIStore((s) => s.addToast);

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/habits/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete habit");
      return id;
    },
    onSuccess: (id) => {
      removeHabit(id);
      queryClient.invalidateQueries({ queryKey: ["habits"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      addToast({
        type: "info",
        title: "Habit archived",
        duration: 3000,
      });
    },
  });
}

// ============ COMPLETIONS ============

export function useCompletions(from?: string, to?: string) {
  const setCompletions = useHabitStore((s) => s.setCompletions);

  return useQuery({
    queryKey: ["completions", from, to],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      const res = await fetch(`/api/completions?${params}`);
      if (!res.ok) throw new Error("Failed to fetch completions");
      const json = await res.json();
      setCompletions(json.data);
      return json.data as HabitCompletion[];
    },
  });
}

export function useToggleCompletion() {
  const queryClient = useQueryClient();
  const toggleCompletion = useHabitStore((s) => s.toggleCompletion);
  const triggerConfetti = useUIStore((s) => s.triggerConfetti);
  const addToast = useUIStore((s) => s.addToast);

  return useMutation({
    mutationFn: async (data: {
      habitId: string;
      date: string;
      completed: boolean;
      note?: string;
    }) => {
      const res = await fetch("/api/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to toggle completion");
      return res.json();
    },
    onMutate: async (data) => {
      // Optimistic update
      toggleCompletion(data.habitId, data.date, data.completed);
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      queryClient.invalidateQueries({ queryKey: ["completions"] });

      // Check for 100% completion
      if (result.data?.allCompleted) {
        triggerConfetti();
        addToast({
          type: "milestone",
          title: "🎉 Perfect Day!",
          message: "You completed all habits today! Amazing!",
          duration: 5000,
        });
      }
    },
    onError: (_, data) => {
      // Revert optimistic update
      toggleCompletion(data.habitId, data.date, !data.completed);
    },
  });
}

// ============ STATS ============

export function useStats() {
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/stats");
        if (!res.ok) throw new Error("Failed to fetch stats");
        const json = await res.json();
        return json.data;
      } catch (err) {
        console.warn("Using mock stats (API failed)");
        const { MOCK_STATS } = await import("@/lib/mock-data");
        return MOCK_STATS;
      }
    },
    staleTime: 10 * 1000, // 10 seconds
  });
}
