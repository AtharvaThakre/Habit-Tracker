import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { subDays, format } from "date-fns";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create demo user
  const hashedPassword = await bcrypt.hash("password123", 12);
  const user = await prisma.user.upsert({
    where: { email: "demo@habitflow.app" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@habitflow.app",
      password: hashedPassword,
      level: 3,
      xp: 450,
    },
  });

  console.log(`👤 Created user: ${user.email}`);

  // Create habits
  const habits = [
    { name: "Morning Run", icon: "🏃", color: "#EF4444", category: "fitness", priority: 2 },
    { name: "Read 30 min", icon: "📚", color: "#3B82F6", category: "study", priority: 1 },
    { name: "Meditate", icon: "🧘", color: "#06B6D4", category: "mindfulness", priority: 2 },
    { name: "Drink 8 glasses", icon: "💧", color: "#22C55E", category: "health", priority: 1 },
    { name: "Journal", icon: "✍️", color: "#A855F7", category: "creativity", priority: 0 },
    { name: "No sugar", icon: "🍎", color: "#F97316", category: "nutrition", priority: 1 },
    { name: "Sleep by 11pm", icon: "😴", color: "#6366F1", category: "sleep", priority: 2 },
  ];

  const createdHabits = [];
  for (let i = 0; i < habits.length; i++) {
    const habit = await prisma.habit.upsert({
      where: { id: `seed-habit-${i}` },
      update: {},
      create: {
        id: `seed-habit-${i}`,
        userId: user.id,
        ...habits[i],
        order: i,
      },
    });
    createdHabits.push(habit);
  }

  console.log(`✅ Created ${createdHabits.length} habits`);

  // Create completions for last 30 days
  const today = new Date();
  let completionCount = 0;

  for (let dayOffset = 29; dayOffset >= 0; dayOffset--) {
    const date = subDays(today, dayOffset);
    const dateStr = format(date, "yyyy-MM-dd");
    const dateObj = new Date(dateStr + "T00:00:00Z");

    for (const habit of createdHabits) {
      // Random completion with varying probability
      const probability = 0.65 + Math.random() * 0.2;
      if (Math.random() < probability) {
        await prisma.habitCompletion.upsert({
          where: { habitId_date: { habitId: habit.id, date: dateObj } },
          update: {},
          create: {
            habitId: habit.id,
            userId: user.id,
            date: dateObj,
            completed: true,
          },
        });
        completionCount++;
      }
    }
  }

  console.log(`📊 Created ${completionCount} completions`);
  console.log("✨ Seed complete!");
  console.log("📧 Login: demo@habitflow.app / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
