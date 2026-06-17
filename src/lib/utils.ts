import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, subDays, addDays } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return format(new Date(date), "MMM dd, yyyy");
}

export function formatDateShort(date: Date | string): string {
  return format(new Date(date), "MMM dd");
}

export function formatRelative(date: Date | string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function getWeekRange(date: Date = new Date()) {
  return {
    start: startOfWeek(date, { weekStartsOn: 1 }),
    end: endOfWeek(date, { weekStartsOn: 1 }),
  };
}

export function getMonthRange(date: Date = new Date()) {
  return {
    start: startOfMonth(date),
    end: endOfMonth(date),
  };
}

export function getDaysInRange(start: Date, end: Date): Date[] {
  return eachDayOfInterval({ start, end });
}

export function isSameDateDay(date1: Date, date2: Date): boolean {
  return isSameDay(date1, date2);
}

export function getDateNDaysAgo(n: number): Date {
  return subDays(new Date(), n);
}

export function getDateNDaysAhead(n: number): Date {
  return addDays(new Date(), n);
}

export function toDateString(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function fromDateString(dateStr: string): Date {
  return new Date(dateStr + "T00:00:00");
}

// XP & Level calculations
export const XP_PER_COMPLETION = 10;
export const STREAK_BONUS_MULTIPLIER = 2;

export function calculateLevel(xp: number): number {
  // Level N requires N * 100 XP total
  // Total XP for level N = sum(1..N) * 100 = N*(N+1)/2 * 100
  let level = 1;
  let totalXpNeeded = 0;
  while (totalXpNeeded + level * 100 <= xp) {
    totalXpNeeded += level * 100;
    level++;
  }
  return level;
}

export function xpForNextLevel(currentLevel: number): number {
  return currentLevel * 100;
}

export function xpProgressInLevel(xp: number, level: number): number {
  let totalXpForCurrentLevel = 0;
  for (let i = 1; i < level; i++) {
    totalXpForCurrentLevel += i * 100;
  }
  return xp - totalXpForCurrentLevel;
}

export function completionPercentage(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

// Color utils
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function hexToRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return `rgba(0, 0, 0, ${alpha})`;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}
