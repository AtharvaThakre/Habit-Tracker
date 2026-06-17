import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createHabitSchema } from "@/lib/validations";

// GET /api/habits - List user's habits
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const habits = await prisma.habit.findMany({
      where: { userId: session.user.id, isArchived: false },
      orderBy: [{ priority: "desc" }, { order: "asc" }, { createdAt: "asc" }],
    });

    return NextResponse.json({ data: habits });
  } catch (error) {
    console.error("Error fetching habits:", error);
    return NextResponse.json({ error: "Failed to fetch habits" }, { status: 500 });
  }
}

// POST /api/habits - Create a new habit
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = createHabitSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten() },
        { status: 400 }
      );
    }

    // Get the max order for new habit
    const maxOrder = await prisma.habit.aggregate({
      where: { userId: session.user.id },
      _max: { order: true },
    });

    const habit = await prisma.habit.create({
      data: {
        ...validation.data,
        userId: session.user.id,
        order: (maxOrder._max.order ?? -1) + 1,
      },
    });

    return NextResponse.json({ data: habit }, { status: 201 });
  } catch (error) {
    console.error("Error creating habit:", error);
    return NextResponse.json({ error: "Failed to create habit" }, { status: 500 });
  }
}
