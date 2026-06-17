import { z } from "zod";

export const createHabitSchema = z.object({
  name: z.string().min(1, "Habit name is required").max(100, "Name too long"),
  description: z.string().max(500).optional(),
  icon: z.string().default("✅"),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid color").default("#7C3AED"),
  category: z.string().default("general"),
  priority: z.number().min(0).max(2).default(0),
  frequency: z.enum(["daily", "weekdays", "weekends", "custom"]).default("daily"),
  customDays: z.array(z.number().min(0).max(6)).default([]),
  goalCount: z.number().min(1).max(100).default(1),
});

export const updateHabitSchema = createHabitSchema.partial().extend({
  isArchived: z.boolean().optional(),
  order: z.number().optional(),
});

export const toggleCompletionSchema = z.object({
  habitId: z.string().min(1, "Habit ID is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  completed: z.boolean(),
  note: z.string().max(500).optional(),
});

export const moodEntrySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  mood: z.number().min(1).max(5),
  note: z.string().max(500).optional(),
  energy: z.number().min(1).max(5).optional(),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type CreateHabitInput = z.infer<typeof createHabitSchema>;
export type UpdateHabitInput = z.infer<typeof updateHabitSchema>;
export type ToggleCompletionInput = z.infer<typeof toggleCompletionSchema>;
export type MoodEntryInput = z.infer<typeof moodEntrySchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
