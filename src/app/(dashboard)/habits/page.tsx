"use client";

import { useHabits } from "@/hooks/use-habits";
import { useCompletions } from "@/hooks/use-habits";
import { HabitList } from "@/components/habits/habit-list";
import { toDateString } from "@/lib/utils";

export default function HabitsPage() {
  const todayStr = toDateString(new Date());
  const { data: habits } = useHabits();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-heading text-text-primary">
          My Habits
        </h1>
        <p className="text-sm text-text-muted mt-1">
          Manage your daily habits and track completions
        </p>
      </div>

      <div className="bg-bg-secondary border border-border-default rounded-2xl p-6">
        <HabitList date={todayStr} />
      </div>
    </div>
  );
}
