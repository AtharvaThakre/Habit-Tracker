"use client";

import { useStats } from "@/hooks/use-habits";
import {
  WeeklyBarChart,
  MonthlyLineChart,
  CompletionDonut,
  HeatmapCalendar,
  HabitRankings,
} from "@/components/analytics/charts";
import { StatsCard } from "@/components/analytics/stats-card";

export default function AnalyticsPage() {
  const { data: stats, isLoading } = useStats();
  const overview = stats?.overview;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-[120px] rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-[300px] rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-heading text-text-primary">
          Analytics
        </h1>
        <p className="text-sm text-text-muted mt-1">
          Deep dive into your habit data and trends
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Current Streak"
          value={overview?.currentStreak ?? 0}
          suffix="days"
          icon="streak"
          delay={0}
        />
        <StatsCard
          title="Longest Streak"
          value={overview?.longestStreak ?? 0}
          suffix="days"
          icon="streak"
          delay={1}
        />
        <StatsCard
          title="This Week"
          value={overview?.weekPercentage ?? 0}
          suffix="%"
          icon="calendar"
          delay={2}
        />
        <StatsCard
          title="Level"
          value={overview?.level ?? 1}
          icon="xp"
          trend="up"
          trendValue={`${overview?.xp ?? 0} XP`}
          delay={3}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeeklyBarChart data={stats?.weeklyData ?? []} />
        <CompletionDonut
          completed={overview?.todayCompleted ?? 0}
          total={overview?.todayTotal ?? 0}
        />
      </div>

      <MonthlyLineChart data={stats?.monthlyData ?? []} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HeatmapCalendar data={stats?.heatmapData ?? []} />
        <HabitRankings habits={stats?.habitRankings ?? []} />
      </div>
    </div>
  );
}
