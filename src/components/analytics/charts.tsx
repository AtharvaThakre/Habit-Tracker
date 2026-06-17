"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import type { WeeklyData, MonthlyData } from "@/types";

// Custom tooltip
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-3 py-2 shadow-xl border border-border-default">
      <p className="text-xs font-medium text-text-secondary mb-0.5">{label}</p>
      <p className="text-sm font-bold text-text-primary">
        {payload[0].value}
        {payload[0].name === "percentage" ? "%" : ""}
      </p>
    </div>
  );
}

// Weekly Bar Chart
export function WeeklyBarChart({ data }: { data: WeeklyData[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-bg-secondary border border-border-default rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
        Weekly Overview
      </h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="25%">
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A3E" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#8888A0" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#8888A0" }}
              domain={[0, "auto"]}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(124, 58, 237, 0.05)" }} />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity={1} />
                <stop offset="100%" stopColor="#A855F7" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <Bar
              dataKey="completed"
              fill="url(#barGradient)"
              radius={[6, 6, 0, 0]}
              maxBarSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

// Monthly Line/Area Chart
export function MonthlyLineChart({ data }: { data: MonthlyData[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="bg-bg-secondary border border-border-default rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
        30-Day Trend
      </h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A3E" vertical={false} />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#8888A0" }}
              tickFormatter={(val) => val.slice(5)}
              interval={4}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#8888A0" }}
              domain={[0, 100]}
              tickFormatter={(val) => `${val}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="percentage"
              stroke="#7C3AED"
              strokeWidth={2}
              fill="url(#areaGradient)"
              dot={false}
              activeDot={{ r: 4, fill: "#7C3AED", stroke: "#fff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

// Completion Donut Chart
export function CompletionDonut({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const remaining = total - completed;

  const data = [
    { name: "Completed", value: completed || 0 },
    { name: "Remaining", value: remaining > 0 ? remaining : 0 },
  ];

  const COLORS = ["#7C3AED", "#2A2A3E"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-bg-secondary border border-border-default rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
        Today&apos;s Progress
      </h3>
      <div className="h-[200px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              animationBegin={200}
              animationDuration={800}
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                  stroke="transparent"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold font-heading text-text-primary">
            {percentage}%
          </span>
          <span className="text-xs text-text-muted">
            {completed}/{total}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Heatmap Calendar
export function HeatmapCalendar({
  data,
}: {
  data: { date: string; count: number; level: number }[];
}) {
  const cellSize = 12;
  const gap = 2;
  const weeks = Math.ceil(data.length / 7);

  const levelColors = [
    "#1A1A26",
    "#3B1F7E",
    "#5B2FAD",
    "#7C3AED",
    "#A855F7",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="bg-bg-secondary border border-border-default rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
        Contribution Heatmap
      </h3>
      <div className="overflow-x-auto">
        <svg
          width={weeks * (cellSize + gap)}
          height={7 * (cellSize + gap)}
          className="mx-auto"
        >
          {data.map((day, i) => {
            const weekIndex = Math.floor(i / 7);
            const dayIndex = i % 7;
            return (
              <motion.rect
                key={day.date}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.001, duration: 0.2 }}
                x={weekIndex * (cellSize + gap)}
                y={dayIndex * (cellSize + gap)}
                width={cellSize}
                height={cellSize}
                rx={3}
                fill={levelColors[day.level]}
                className="cursor-pointer"
              >
                <title>
                  {day.date}: {day.count} completions
                </title>
              </motion.rect>
            );
          })}
        </svg>
      </div>
      {/* Legend */}
      <div className="flex items-center justify-end gap-1 mt-3">
        <span className="text-[10px] text-text-muted mr-1">Less</span>
        {levelColors.map((color, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-sm"
            style={{ backgroundColor: color }}
          />
        ))}
        <span className="text-[10px] text-text-muted ml-1">More</span>
      </div>
    </motion.div>
  );
}

// Habit Rankings
export function HabitRankings({
  habits,
}: {
  habits: {
    id: string;
    name: string;
    icon: string;
    color: string;
    completionRate: number;
    totalCompletions: number;
  }[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      className="bg-bg-secondary border border-border-default rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
        Top Habits
      </h3>
      <div className="space-y-3">
        {habits.map((habit, index) => (
          <div key={habit.id} className="flex items-center gap-3">
            <span className="text-xs font-mono text-text-muted w-4">
              #{index + 1}
            </span>
            <span className="text-lg">{habit.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {habit.name}
              </p>
              <div className="w-full bg-bg-tertiary rounded-full h-1.5 mt-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${habit.completionRate}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: habit.color }}
                />
              </div>
            </div>
            <span className="text-xs font-semibold font-mono text-text-secondary">
              {habit.completionRate}%
            </span>
          </div>
        ))}

        {habits.length === 0 && (
          <p className="text-sm text-text-muted text-center py-4">
            No data yet. Start tracking!
          </p>
        )}
      </div>
    </motion.div>
  );
}
