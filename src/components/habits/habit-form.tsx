"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateHabit, useUpdateHabit, useDeleteHabit, useHabits } from "@/hooks/use-habits";
import { useUIStore } from "@/stores/ui-store";
import { HABIT_CATEGORIES, HABIT_ICONS, HABIT_COLORS, FREQUENCY_OPTIONS, PRIORITY_LABELS, DAY_NAMES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { CreateHabitInput } from "@/lib/validations";

export function HabitFormModal() {
  const activeModal = useUIStore((s) => s.activeModal);
  const editingHabitId = useUIStore((s) => s.editingHabitId);
  const closeModal = useUIStore((s) => s.closeModal);
  const { data: habits } = useHabits();

  const isEditing = activeModal === "editHabit" && editingHabitId;
  const isOpen = activeModal === "addHabit" || isEditing;
  const editingHabit = isEditing ? habits?.find((h) => h.id === editingHabitId) : null;

  const createHabit = useCreateHabit();
  const updateHabit = useUpdateHabit();

  const [form, setForm] = useState<CreateHabitInput>({
    name: "",
    description: "",
    icon: "✅",
    color: "#7C3AED",
    category: "general",
    priority: 0,
    frequency: "daily",
    customDays: [],
    goalCount: 1,
  });

  // Sync form with editing habit
  const resetForm = () => {
    if (editingHabit) {
      setForm({
        name: editingHabit.name,
        description: editingHabit.description || "",
        icon: editingHabit.icon,
        color: editingHabit.color,
        category: editingHabit.category,
        priority: editingHabit.priority,
        frequency: editingHabit.frequency as any,
        customDays: editingHabit.customDays,
        goalCount: editingHabit.goalCount,
      });
    } else {
      setForm({
        name: "",
        description: "",
        icon: "✅",
        color: "#7C3AED",
        category: "general",
        priority: 0,
        frequency: "daily",
        customDays: [],
        goalCount: 1,
      });
    }
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) return;

    if (isEditing && editingHabitId) {
      updateHabit.mutate({ id: editingHabitId, data: form });
    } else {
      createHabit.mutate(form);
    }
    closeModal();
    resetForm();
  };

  return (
    <Modal
      isOpen={!!isOpen}
      onClose={() => {
        closeModal();
        resetForm();
      }}
      title={isEditing ? "Edit Habit" : "Create New Habit"}
      size="lg"
    >
      <div className="space-y-5">
        {/* Name */}
        <Input
          label="Habit Name"
          placeholder="e.g. Drink 8 glasses of water"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        {/* Description */}
        <Input
          label="Description (optional)"
          placeholder="Why this habit matters to you..."
          value={form.description || ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        {/* Icon Picker */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Icon
          </label>
          <div className="flex flex-wrap gap-2">
            {HABIT_ICONS.slice(0, 20).map((icon) => (
              <button
                key={icon}
                onClick={() => setForm({ ...form, icon })}
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all",
                  form.icon === icon
                    ? "bg-accent-violet/20 ring-2 ring-accent-violet scale-110"
                    : "bg-bg-tertiary hover:bg-bg-elevated"
                )}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Color
          </label>
          <div className="flex flex-wrap gap-2">
            {HABIT_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => setForm({ ...form, color })}
                className={cn(
                  "w-7 h-7 rounded-full transition-all",
                  form.color === color && "ring-2 ring-white ring-offset-2 ring-offset-bg-secondary scale-110"
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {HABIT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setForm({ ...form, category: cat.id })}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  form.category === cat.id
                    ? "ring-1 ring-accent-violet"
                    : "bg-bg-tertiary hover:bg-bg-elevated text-text-secondary"
                )}
                style={
                  form.category === cat.id
                    ? { backgroundColor: `${cat.color}15`, color: cat.color }
                    : {}
                }
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Priority
          </label>
          <div className="flex gap-2">
            {PRIORITY_LABELS.map((label, i) => (
              <button
                key={i}
                onClick={() => setForm({ ...form, priority: i })}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all flex-1",
                  form.priority === i
                    ? "bg-accent-violet text-white"
                    : "bg-bg-tertiary text-text-secondary hover:bg-bg-elevated"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Frequency */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Frequency
          </label>
          <div className="flex flex-wrap gap-2">
            {FREQUENCY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setForm({ ...form, frequency: opt.value })}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  form.frequency === opt.value
                    ? "bg-accent-violet text-white"
                    : "bg-bg-tertiary text-text-secondary hover:bg-bg-elevated"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {form.frequency === "custom" && (
            <div className="flex gap-2 mt-3">
              {DAY_NAMES.map((day, i) => (
                <button
                  key={day}
                  onClick={() => {
                    const days = form.customDays.includes(i)
                      ? form.customDays.filter((d) => d !== i)
                      : [...form.customDays, i];
                    setForm({ ...form, customDays: days });
                  }}
                  className={cn(
                    "w-10 h-10 rounded-lg text-xs font-medium transition-all",
                    form.customDays.includes(i)
                      ? "bg-accent-violet text-white"
                      : "bg-bg-tertiary text-text-muted hover:bg-bg-elevated"
                  )}
                >
                  {day}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-2">
          <Button
            variant="ghost"
            onClick={() => {
              closeModal();
              resetForm();
            }}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            isLoading={createHabit.isPending || updateHabit.isPending}
            className="flex-1"
          >
            {isEditing ? "Update Habit" : "Create Habit"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export function DeleteHabitModal() {
  const activeModal = useUIStore((s) => s.activeModal);
  const editingHabitId = useUIStore((s) => s.editingHabitId);
  const closeModal = useUIStore((s) => s.closeModal);
  const deleteHabit = useDeleteHabit();
  const { data: habits } = useHabits();

  const isOpen = activeModal === "deleteHabit" && editingHabitId;
  const habit = habits?.find((h) => h.id === editingHabitId);

  return (
    <Modal
      isOpen={!!isOpen}
      onClose={closeModal}
      title="Delete Habit"
      size="sm"
    >
      <div className="space-y-4">
        <p className="text-text-secondary text-sm">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-text-primary">
            &ldquo;{habit?.name}&rdquo;
          </span>
          ? This action will archive the habit and its data.
        </p>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={closeModal} className="flex-1">
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              if (editingHabitId) {
                deleteHabit.mutate(editingHabitId);
                closeModal();
              }
            }}
            isLoading={deleteHabit.isPending}
            className="flex-1"
          >
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
