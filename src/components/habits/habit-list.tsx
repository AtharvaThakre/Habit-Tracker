"use client";

import { AnimatePresence } from "framer-motion";
import { Plus, Loader2 } from "lucide-react";
import { HabitCard } from "./habit-card";
import { Button } from "@/components/ui/button";
import { useHabits } from "@/hooks/use-habits";
import { useUIStore } from "@/stores/ui-store";
import { toDateString } from "@/lib/utils";

interface HabitListProps {
  date?: string;
}

export function HabitList({ date }: HabitListProps) {
  const todayStr = date || toDateString(new Date());
  const { data: habits, isLoading } = useHabits();
  const openModal = useUIStore((s) => s.openModal);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="skeleton h-[72px] w-full" />
        ))}
      </div>
    );
  }

  if (!habits?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-5xl mb-4">🎯</div>
        <h3 className="text-lg font-semibold text-text-primary mb-1">
          No habits yet
        </h3>
        <p className="text-sm text-text-muted mb-6 max-w-xs">
          Start building consistency by adding your first habit
        </p>
        <Button onClick={() => openModal("addHabit")}>
          <Plus size={16} />
          Add Your First Habit
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
          Today&apos;s Habits
        </h3>
        <Button size="sm" onClick={() => openModal("addHabit")}>
          <Plus size={14} />
          Add Habit
        </Button>
      </div>
      <AnimatePresence mode="popLayout">
        {habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} date={todayStr} />
        ))}
      </AnimatePresence>
    </div>
  );
}
