"use client";

import { useStats } from "@/hooks/use-habits";
import { WeeklyBarChart, HabitRankings } from "@/components/analytics/charts";
import { StatsCard } from "@/components/analytics/stats-card";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, Calendar } from "lucide-react";

export default function WeeklyReviewPage() {
  const { data: stats } = useStats();
  const overview = stats?.overview;
  const weeklyData = stats?.weeklyData ?? [];

  const bestDay = weeklyData.reduce(
    (best: any, day: any) => (day.percentage > (best?.percentage ?? 0) ? day : best),
    weeklyData[0]
  );

  const avgPercentage =
    weeklyData.length > 0
      ? Math.round(
          weeklyData.reduce((sum: number, d: any) => sum + d.percentage, 0) / weeklyData.length
        )
      : 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-heading text-text-primary">
          Weekly Review
        </h1>
        <p className="text-sm text-text-muted mt-1">
          How you performed this week
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          title="Week Average"
          value={avgPercentage}
          suffix="%"
          icon="target"
          delay={0}
        />
        <StatsCard
          title="Best Day"
          value={bestDay?.day ?? "-"}
          icon="calendar"
          trend="up"
          trendValue={`${bestDay?.percentage ?? 0}% completed`}
          delay={1}
        />
        <StatsCard
          title="Streak"
          value={overview?.currentStreak ?? 0}
          suffix="days"
          icon="streak"
          delay={2}
        />
      </div>

      {/* Weekly Chart */}
      <WeeklyBarChart data={weeklyData} />

      {/* Top Habits */}
      <HabitRankings habits={stats?.habitRankings ?? []} />

      {/* Motivational Message */}
      <Card variant="gradient" className="text-center py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Trophy size={40} className="mx-auto text-warning mb-4" />
          <h3 className="text-xl font-bold font-heading text-text-primary mb-2">
            {avgPercentage >= 80
              ? "Outstanding Week! 🎉"
              : avgPercentage >= 50
              ? "Great Progress! 💪"
              : "Keep Going! 🌱"}
          </h3>
          <p className="text-sm text-text-secondary max-w-md mx-auto">
            {avgPercentage >= 80
              ? "You crushed it this week! Your consistency is building unstoppable momentum."
              : avgPercentage >= 50
              ? "You're making solid progress. Every completed habit brings you closer to your goals."
              : "Every day is a new opportunity. Focus on one habit at a time and watch your progress grow."}
          </p>
        </motion.div>
      </Card>
    </div>
  );
}
