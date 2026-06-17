// Habit categories with icons and colors
export const HABIT_CATEGORIES = [
  { id: "health", label: "Health", icon: "❤️", color: "#EF4444" },
  { id: "fitness", label: "Fitness", icon: "💪", color: "#F97316" },
  { id: "study", label: "Study", icon: "📚", color: "#3B82F6" },
  { id: "work", label: "Work", icon: "💼", color: "#8B5CF6" },
  { id: "mindfulness", label: "Mindfulness", icon: "🧘", color: "#06B6D4" },
  { id: "finance", label: "Finance", icon: "💰", color: "#22C55E" },
  { id: "social", label: "Social", icon: "👥", color: "#EC4899" },
  { id: "creativity", label: "Creativity", icon: "🎨", color: "#F59E0B" },
  { id: "nutrition", label: "Nutrition", icon: "🥗", color: "#10B981" },
  { id: "sleep", label: "Sleep", icon: "😴", color: "#6366F1" },
  { id: "hygiene", label: "Hygiene", icon: "🧼", color: "#14B8A6" },
  { id: "general", label: "General", icon: "✅", color: "#7C3AED" },
] as const;

export const HABIT_ICONS = [
  "✅", "❤️", "💪", "📚", "💼", "🧘", "💰", "👥", "🎨", "🥗",
  "😴", "🧼", "🏃", "🎯", "⭐", "🔥", "💧", "🍎", "📝", "🎵",
  "🏋️", "🧠", "🌱", "☀️", "🌙", "💊", "🚶", "🚴", "🏊", "🧹",
  "📖", "✍️", "🎸", "🖥️", "📱", "🍳", "🥤", "🧪", "🎮", "📸",
];

export const HABIT_COLORS = [
  "#7C3AED", "#A855F7", "#8B5CF6", "#6366F1",
  "#3B82F6", "#06B6D4", "#14B8A6", "#10B981",
  "#22C55E", "#84CC16", "#F59E0B", "#F97316",
  "#EF4444", "#EC4899", "#D946EF", "#8B5CF6",
];

export const PRIORITY_LABELS = ["Low", "Medium", "High"] as const;

export const FREQUENCY_OPTIONS = [
  { value: "daily", label: "Every day" },
  { value: "weekdays", label: "Weekdays only" },
  { value: "weekends", label: "Weekends only" },
  { value: "custom", label: "Custom days" },
] as const;

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const DAY_NAMES_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

export const MOOD_EMOJIS = ["😢", "😕", "😐", "😊", "😄"] as const;
export const MOOD_LABELS = ["Terrible", "Bad", "Okay", "Good", "Amazing"] as const;

// Level titles
export const LEVEL_TITLES: Record<number, string> = {
  1: "Beginner",
  2: "Starter",
  3: "Achiever",
  4: "Dedicated",
  5: "Consistent",
  6: "Warrior",
  7: "Champion",
  8: "Master",
  9: "Legend",
  10: "Unstoppable",
};

export function getLevelTitle(level: number): string {
  if (level >= 10) return LEVEL_TITLES[10];
  return LEVEL_TITLES[level] || "Beginner";
}

// Navigation items
export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/dashboard/habits", label: "Habits", icon: "CheckSquare" },
  { href: "/dashboard/analytics", label: "Analytics", icon: "BarChart3" },
  { href: "/dashboard/weekly-review", label: "Weekly Review", icon: "Calendar" },
  { href: "/dashboard/monthly-insights", label: "Monthly Insights", icon: "TrendingUp" },
  { href: "/dashboard/settings", label: "Settings", icon: "Settings" },
  { href: "/dashboard/profile", label: "Profile", icon: "User" },
] as const;
