"use client";

import { useStats } from "@/hooks/use-habits";
import { MonthlyLineChart, HeatmapCalendar, HabitRankings } from "@/components/analytics/charts";
import { StatsCard } from "@/components/analytics/stats-card";

export default function MonthlyInsightsPage() {
  const { data: stats } = useStats();
  const overview = stats?.overview;
  const monthlyData = stats?.monthlyData ?? [];
  const avgMonthly = monthlyData.length > 0
    ? Math.round(monthlyData.reduce((sum: number, d: any) => sum + d.percentage, 0) / monthlyData.length)
    : 0;
  const totalCompletions = monthlyData.reduce((sum: number, d: any) => sum + d.completed, 0);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-heading text-text-primary">Monthly Insights</h1>
        <p className="text-sm text-text-muted mt-1">Your 30-day habit performance overview</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Monthly Avg" value={avgMonthly} suffix="%" icon="target" delay={0} />
        <StatsCard title="Total Completions" value={totalCompletions} icon="calendar" delay={1} />
        <StatsCard title="Current Streak" value={overview?.currentStreak ?? 0} suffix="days" icon="streak" delay={2} />
        <StatsCard title="Longest Streak" value={overview?.longestStreak ?? 0} suffix="days" icon="streak" delay={3} />
      </div>
      <MonthlyLineChart data={monthlyData} />
      <HeatmapCalendar data={stats?.heatmapData ?? []} />
      <HabitRankings habits={stats?.habitRankings ?? []} />
    </div>
  );
}
