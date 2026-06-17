"use client";

import { motion } from "framer-motion";
import { MoreHorizontal, Flame, Edit2, Trash2 } from "lucide-react";
import { HabitCheckbox } from "./habit-checkbox";
import { cn } from "@/lib/utils";
import { HABIT_CATEGORIES } from "@/lib/constants";
import { useToggleCompletion } from "@/hooks/use-habits";
import { useHabitStore } from "@/stores/habit-store";
import { useUIStore } from "@/stores/ui-store";
import { useState } from "react";
import type { Habit } from "@/types";

interface HabitCardProps {
  habit: Habit;
  date: string;
}

export function HabitCard({ habit, date }: HabitCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isCompleted = useHabitStore((s) => s.isCompleted);
  const completed = isCompleted(habit.id, date);
  const toggle = useToggleCompletion();
  const openModal = useUIStore((s) => s.openModal);

  const category = HABIT_CATEGORIES.find((c) => c.id === habit.category);

  const handleToggle = (checked: boolean) => {
    toggle.mutate({
      habitId: habit.id,
      date,
      completed: checked,
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative flex items-center gap-4 p-4 rounded-xl transition-all duration-300",
        "bg-bg-secondary border border-border-default",
        "hover:bg-bg-tertiary hover:border-border-subtle",
        completed && "border-opacity-50"
      )}
      style={{
        borderLeftColor: habit.color,
        borderLeftWidth: "3px",
      }}
    >
      <HabitCheckbox
        checked={completed}
        onChange={handleToggle}
        color={habit.color}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-lg">{habit.icon}</span>
          <h4
            className={cn(
              "font-medium text-sm transition-all duration-300",
              completed
                ? "text-text-muted line-through"
                : "text-text-primary"
            )}
          >
            {habit.name}
          </h4>
          {category && (
            <span
              className="text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider"
              style={{
                backgroundColor: `${category.color}15`,
                color: category.color,
              }}
            >
              {category.label}
            </span>
          )}
        </div>
        {habit.description && (
          <p className="text-xs text-text-muted mt-0.5 truncate">
            {habit.description}
          </p>
        )}
      </div>

      {/* Streak indicator */}
      <div className="flex items-center gap-1 text-xs text-text-muted">
        <Flame size={14} className={cn(completed && "text-warning animate-streak-fire")} />
      </div>

      {/* Menu */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-bg-elevated text-text-muted hover:text-text-primary transition-all"
        >
          <MoreHorizontal size={16} />
        </button>

        {menuOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="absolute right-0 top-8 z-20 w-40 py-1 rounded-xl bg-bg-elevated border border-border-default shadow-xl"
            >
              <button
                onClick={() => {
                  openModal("editHabit", habit.id);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
              >
                <Edit2 size={14} />
                Edit
              </button>
              <button
                onClick={() => {
                  openModal("deleteHabit", habit.id);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-danger/10 transition-colors"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
}
