import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { toggleCompletionSchema } from "@/lib/validations";
import { XP_PER_COMPLETION, STREAK_BONUS_MULTIPLIER } from "@/lib/utils";

// POST /api/completions - Toggle habit completion
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = toggleCompletionSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { habitId, date, completed, note } = validation.data;
    const dateObj = new Date(date + "T00:00:00Z");

    // Verify habit ownership
    const habit = await prisma.habit.findFirst({
      where: { id: habitId, userId: session.user.id },
    });

    if (!habit) {
      return NextResponse.json({ error: "Habit not found" }, { status: 404 });
    }

    let completion;
    let xpChange = 0;

    if (completed) {
      // Upsert completion
      completion = await prisma.habitCompletion.upsert({
        where: { habitId_date: { habitId, date: dateObj } },
        update: { completed: true, note: note || null },
        create: {
          habitId,
          userId: session.user.id,
          date: dateObj,
          completed: true,
          note: note || null,
        },
      });

      // Calculate XP
      xpChange = XP_PER_COMPLETION;

      // Update user XP
      await prisma.user.update({
        where: { id: session.user.id },
        data: { xp: { increment: xpChange } },
      });
    } else {
      // Remove completion
      await prisma.habitCompletion
        .delete({
          where: { habitId_date: { habitId, date: dateObj } },
        })
        .catch(() => {
          // Ignore if not found
        });

      // Deduct XP
      xpChange = -XP_PER_COMPLETION;
      await prisma.user.update({
        where: { id: session.user.id },
        data: { xp: { decrement: XP_PER_COMPLETION } },
      });
    }

    // Get today's stats after toggle
    const todayCompletions = await prisma.habitCompletion.count({
      where: { userId: session.user.id, date: dateObj },
    });

    const totalHabits = await prisma.habit.count({
      where: { userId: session.user.id, isArchived: false },
    });

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { xp: true, level: true },
    });

    return NextResponse.json({
      data: {
        completion,
        xpChange,
        todayCompleted: todayCompletions,
        todayTotal: totalHabits,
        todayPercentage: totalHabits > 0 ? Math.round((todayCompletions / totalHabits) * 100) : 0,
        userXp: user?.xp ?? 0,
        allCompleted: todayCompletions >= totalHabits && totalHabits > 0,
      },
    });
  } catch (error) {
    console.error("Error toggling completion:", error);
    return NextResponse.json({ error: "Failed to toggle completion" }, { status: 500 });
  }
}

// GET /api/completions?from=YYYY-MM-DD&to=YYYY-MM-DD
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const where: any = { userId: session.user.id };

    if (from) {
      where.date = { ...where.date, gte: new Date(from + "T00:00:00Z") };
    }
    if (to) {
      where.date = { ...where.date, lte: new Date(to + "T00:00:00Z") };
    }

    const completions = await prisma.habitCompletion.findMany({
      where,
      orderBy: { date: "desc" },
    });

    return NextResponse.json({ data: completions });
  } catch (error) {
    console.error("Error fetching completions:", error);
    return NextResponse.json({ error: "Failed to fetch completions" }, { status: 500 });
  }
}
