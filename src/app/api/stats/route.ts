import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { subDays, format, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";

// GET /api/stats - Get overview statistics
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = format(today, "yyyy-MM-dd");
    const todayDate = new Date(todayStr + "T00:00:00Z");

    // Get active habits
    const habits = await prisma.habit.findMany({
      where: { userId, isArchived: false },
    });

    const totalHabits = habits.length;

    // Today's completions
    const todayCompletions = await prisma.habitCompletion.count({
      where: { userId, date: todayDate },
    });

    // This week's data
    const weekStart = startOfWeek(today, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

    const weekCompletions = await prisma.habitCompletion.findMany({
      where: {
        userId,
        date: {
          gte: new Date(format(weekStart, "yyyy-MM-dd") + "T00:00:00Z"),
          lte: new Date(format(weekEnd, "yyyy-MM-dd") + "T00:00:00Z"),
        },
      },
    });

    // Weekly data for chart
    const weeklyData = weekDays.map((day) => {
      const dayStr = format(day, "yyyy-MM-dd");
      const dayCompletions = weekCompletions.filter(
        (c) => format(new Date(c.date), "yyyy-MM-dd") === dayStr
      ).length;
      return {
        day: format(day, "EEE"),
        date: dayStr,
        completed: dayCompletions,
        total: totalHabits,
        percentage: totalHabits > 0 ? Math.round((dayCompletions / totalHabits) * 100) : 0,
      };
    });

    // Calculate streak
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    // Check last 365 days for streak calculation
    for (let i = 0; i < 365; i++) {
      const checkDate = subDays(today, i);
      const checkDateStr = format(checkDate, "yyyy-MM-dd");
      const dayCompletions = await prisma.habitCompletion.count({
        where: {
          userId,
          date: new Date(checkDateStr + "T00:00:00Z"),
        },
      });

      if (dayCompletions > 0) {
        tempStreak++;
        if (i === 0 || currentStreak > 0 || i === 0) {
          currentStreak = tempStreak;
        }
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        if (i === 0) {
          // Today not completed yet, check from yesterday
          currentStreak = 0;
        } else {
          if (currentStreak === 0) currentStreak = 0;
          break;
        }
        tempStreak = 0;
      }
    }

    // Monthly data (last 30 days)
    const monthlyData = [];
    for (let i = 29; i >= 0; i--) {
      const day = subDays(today, i);
      const dayStr = format(day, "yyyy-MM-dd");
      const dayCompletions = await prisma.habitCompletion.count({
        where: {
          userId,
          date: new Date(dayStr + "T00:00:00Z"),
        },
      });
      monthlyData.push({
        date: dayStr,
        completed: dayCompletions,
        total: totalHabits,
        percentage: totalHabits > 0 ? Math.round((dayCompletions / totalHabits) * 100) : 0,
      });
    }

    // Top habits by completion rate (last 30 days)
    const thirtyDaysAgo = subDays(today, 30);
    const habitRankings = await Promise.all(
      habits.map(async (habit) => {
        const completionCount = await prisma.habitCompletion.count({
          where: {
            habitId: habit.id,
            date: {
              gte: new Date(format(thirtyDaysAgo, "yyyy-MM-dd") + "T00:00:00Z"),
            },
          },
        });
        return {
          id: habit.id,
          name: habit.name,
          icon: habit.icon,
          color: habit.color,
          completionRate: Math.round((completionCount / 30) * 100),
          totalCompletions: completionCount,
        };
      })
    );

    habitRankings.sort((a, b) => b.completionRate - a.completionRate);

    // User level/XP
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { xp: true, level: true },
    });

    // Heatmap data (last 365 days)
    const heatmapData = [];
    for (let i = 364; i >= 0; i--) {
      const day = subDays(today, i);
      const dayStr = format(day, "yyyy-MM-dd");
      const count = await prisma.habitCompletion.count({
        where: {
          userId,
          date: new Date(dayStr + "T00:00:00Z"),
        },
      });
      const level = count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 5 ? 3 : 4;
      heatmapData.push({ date: dayStr, count, level });
    }

    const weekCompleted = weekCompletions.length;
    const weekTotal = totalHabits * 7;

    return NextResponse.json({
      data: {
        overview: {
          currentStreak,
          longestStreak,
          todayCompleted: todayCompletions,
          todayTotal: totalHabits,
          todayPercentage: totalHabits > 0 ? Math.round((todayCompletions / totalHabits) * 100) : 0,
          weekCompleted,
          weekTotal,
          weekPercentage: weekTotal > 0 ? Math.round((weekCompleted / weekTotal) * 100) : 0,
          totalHabits,
          level: user?.level ?? 1,
          xp: user?.xp ?? 0,
          xpForNext: (user?.level ?? 1) * 100,
          xpProgress: (user?.xp ?? 0) % ((user?.level ?? 1) * 100),
        },
        weeklyData,
        monthlyData,
        habitRankings: habitRankings.slice(0, 5),
        heatmapData,
      },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
