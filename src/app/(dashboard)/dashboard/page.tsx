"use client";

import { useState, useCallback, useRef, useMemo } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  getDay,
} from "date-fns";
import "./spreadsheet.css";

/* ===== DATA TYPES ===== */
type HabitDef = {
  id: string;
  name: string;
  goal: number;
};

type CheckState = Record<string, Record<number, boolean>>;

type WeekDef = {
  weekNum: number;
  days: { dayOfWeek: string; date: number }[];
};

/* ===== CONSTANTS ===== */
const HABITS: HabitDef[] = [
  { id: "running", name: "Running", goal: 30 },
  { id: "meditation", name: "Meditation", goal: 25 },
  { id: "bath", name: "Taking a Bath", goal: 20 },
  { id: "eating", name: "Eating healthy", goal: 25 },
  { id: "water", name: "Drink 2L of water", goal: 25 },
  { id: "reading", name: "Reading Books", goal: 15 },
  { id: "stretching", name: "Stretching", goal: 28 },
  { id: "save", name: "Save 5$", goal: 28 },
  { id: "sleep", name: "Sleep early", goal: 25 },
];

const DAY_ABBR = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/* ===== HELPERS ===== */
function buildWeeks(year: number, month: number): WeekDef[] {
  const start = startOfMonth(new Date(year, month));
  const end = endOfMonth(new Date(year, month));
  const allDays = eachDayOfInterval({ start, end });

  const weeks: WeekDef[] = [];
  let currentWeek: WeekDef = { weekNum: 1, days: [] };

  allDays.forEach((d) => {
    const dow = getDay(d);
    currentWeek.days.push({
      dayOfWeek: DAY_ABBR[dow],
      date: d.getDate(),
    });
    // End week on Saturday, but only create a new week if we haven't hit 5 yet
    if (dow === 6 && d.getDate() !== end.getDate()) {
      weeks.push(currentWeek);
      if (weeks.length < 5) {
        currentWeek = { weekNum: weeks.length + 1, days: [] };
      } else {
        // Keep adding to the last week (already pushed)
        currentWeek = weeks[weeks.length - 1];
      }
    }
  });

  // Push the final partial week if it hasn't been pushed
  if (!weeks.includes(currentWeek) && currentWeek.days.length > 0) {
    weeks.push(currentWeek);
  }

  return weeks;
}

function generateInitialChecks(
  habits: HabitDef[],
  totalDays: number,
  todayDate: number
): CheckState {
  const state: CheckState = {};
  habits.forEach((h) => {
    state[h.id] = {};
    for (let d = 1; d <= Math.min(todayDate, totalDays); d++) {
      const hash = (h.id.charCodeAt(0) * 31 + d * 17) % 10;
      if (d <= todayDate - 1) {
        state[h.id][d] = hash < 7;
      } else if (d === todayDate) {
        state[h.id][d] = hash < 4;
      }
    }
  });
  return state;
}

/* ===== MAIN COMPONENT ===== */
export default function DashboardPage() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayDate = now.getDate();
  const monthName = format(now, "MMMM yyyy");

  const weeks = useMemo(() => buildWeeks(year, month), [year, month]);
  const totalDaysInMonth = endOfMonth(new Date(year, month)).getDate();

  const [checks, setChecks] = useState<CheckState>(() =>
    generateInitialChecks(HABITS, totalDaysInMonth, todayDate)
  );

  // Scroll sync refs
  const topScrollRef = useRef<HTMLDivElement>(null);
  const bottomScrollRef = useRef<HTMLDivElement>(null);
  const isSyncing = useRef(false);

  const syncScroll = useCallback(
    (source: "top" | "bottom") => {
      if (isSyncing.current) return;
      isSyncing.current = true;
      const src =
        source === "top" ? topScrollRef.current : bottomScrollRef.current;
      const dst =
        source === "top" ? bottomScrollRef.current : topScrollRef.current;
      if (src && dst) {
        dst.scrollLeft = src.scrollLeft;
      }
      requestAnimationFrame(() => {
        isSyncing.current = false;
      });
    },
    []
  );

  const toggleCheck = useCallback(
    (habitId: string, day: number) => {
      setChecks((prev) => {
        const next = { ...prev };
        next[habitId] = { ...next[habitId] };
        next[habitId][day] = !next[habitId][day];
        return next;
      });
    },
    []
  );

  /* ===== DERIVED STATS ===== */
  const dayStats = useMemo(() => {
    const stats: Record<number, { completed: number; goal: number }> = {};
    for (let d = 1; d <= totalDaysInMonth; d++) {
      let completed = 0;
      HABITS.forEach((h) => {
        if (checks[h.id]?.[d]) completed++;
      });
      stats[d] = { completed, goal: HABITS.length };
    }
    return stats;
  }, [checks, totalDaysInMonth]);

  const weekStats = useMemo(() => {
    return weeks.map((w) => {
      let completed = 0;
      let total = 0;
      w.days.forEach((d) => {
        completed += dayStats[d.date]?.completed ?? 0;
        total += HABITS.length;
      });
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed, total, pct };
    });
  }, [weeks, dayStats]);

  const globalStats = useMemo(() => {
    let totalCompleted = 0;
    let totalGoal = 0;
    HABITS.forEach((h) => {
      totalGoal += h.goal;
      for (let d = 1; d <= totalDaysInMonth; d++) {
        if (checks[h.id]?.[d]) totalCompleted++;
      }
    });
    const pct =
      totalGoal > 0 ? Math.round((totalCompleted / totalGoal) * 100) : 0;
    return {
      completed: totalCompleted,
      goal: totalGoal,
      pct,
      remaining: totalGoal - totalCompleted,
    };
  }, [checks, totalDaysInMonth]);

  return (
    <div className="spreadsheet-dashboard">
      {/* ===== TOP SECTION: WEEKLY OVERVIEW ===== */}
      <div className="sheet-section">
        <div
          className="section-title"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>WEEKLY OVERVIEW</span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 500,
              textTransform: "none",
              letterSpacing: 0,
              color: "var(--sheet-text-muted)",
            }}
          >
            {monthName}
          </span>
        </div>
        <div className="weekly-overview">
          {/* LEFT SIDEBAR */}
          <div className="global-progress-sidebar">
            {/* Row 1: Week header spacer */}
            <div className="sidebar-row sidebar-header-spacer" />

            {/* Row 2: Day names spacer */}
            <div className="sidebar-row sidebar-daynames-spacer" />

            {/* Row 3: Day dates spacer */}
            <div className="sidebar-row sidebar-dates-spacer" />

            {/* Row 4: Global progress (aligned with bar area) */}
            <div className="sidebar-progress-block">
              <div className="gp-inner">
                <h3 className="gp-title">Global Progress</h3>
                <span className="gp-fraction">
                  {globalStats.completed}/{globalStats.goal}
                </span>
                <span className="gp-percentage">{globalStats.pct}%</span>
              </div>
            </div>

            {/* Row 5: Completed label */}
            <div className="sidebar-stat-label-row">
              <span>Completed</span>
            </div>

            {/* Row 6: Goal label */}
            <div className="sidebar-stat-label-row">
              <span>Goal</span>
            </div>

            {/* Row 7: Left label */}
            <div className="sidebar-stat-label-row">
              <span>Left</span>
            </div>

            {/* Row 8: Weekly Progress label */}
            <div className="sidebar-weekly-label">
              <span>Weekly Progress</span>
            </div>
          </div>

          {/* RIGHT TIMELINE */}
          <div
            className="weekly-timeline scroll-synced"
            ref={topScrollRef}
            onScroll={() => syncScroll("top")}
          >
            <div className="timeline-inner">
              {weeks.map((week, wi) => (
                <div className="week-column" data-week={wi + 1} key={wi}>
                  {/* Week Header */}
                  <div className="week-header">Week {wi + 1}</div>

                  {/* Day names */}
                  <div className="day-names-row">
                    {week.days.map((d, di) => (
                      <div
                        className={`day-cell ${d.date === todayDate ? "today" : ""}`}
                        key={di}
                      >
                        {d.dayOfWeek}
                      </div>
                    ))}
                  </div>

                  {/* Day dates */}
                  <div className="day-dates-row">
                    {week.days.map((d, di) => (
                      <div
                        className={`day-cell ${d.date === todayDate ? "today" : ""}`}
                        key={di}
                      >
                        {d.date}
                      </div>
                    ))}
                  </div>

                  {/* Bar graph */}
                  <div className="bar-area">
                    {week.days.map((d, di) => {
                      const completed = dayStats[d.date]?.completed ?? 0;
                      const heightPct =
                        completed > 0
                          ? Math.max(8, (completed / HABITS.length) * 100)
                          : 0;
                      return (
                        <div className="bar-container" key={di}>
                          <div
                            className={`bar ${completed === 0 ? "empty" : ""}`}
                            style={{
                              height:
                                completed > 0 ? `${heightPct}%` : "4px",
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Completed row */}
                  <div className="stats-row">
                    {week.days.map((d, di) => (
                      <div className="stats-cell" key={di}>
                        {dayStats[d.date]?.completed ?? 0}
                      </div>
                    ))}
                  </div>

                  {/* Goal row */}
                  <div className="stats-row">
                    {week.days.map((_, di) => (
                      <div className="stats-cell" key={di}>
                        {HABITS.length}
                      </div>
                    ))}
                  </div>

                  {/* Left row */}
                  <div className="stats-row">
                    {week.days.map((d, di) => {
                      const left =
                        HABITS.length - (dayStats[d.date]?.completed ?? 0);
                      return (
                        <div className="stats-cell" key={di}>
                          {left}
                        </div>
                      );
                    })}
                  </div>

                  {/* Weekly Summary */}
                  <div className="week-summary">
                    <div className="week-summary-fraction">
                      {weekStats[wi].completed}/{weekStats[wi].total}
                    </div>
                    <div className="week-summary-pct">
                      {weekStats[wi].pct}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM SECTION: DAILY HABITS ===== */}
      <div className="sheet-section">
        <div className="daily-habits">
          {/* LEFT FIXED COLUMN */}
          <div className="habits-sidebar">
            {/* Header: name + goals */}
            <div className="habits-sidebar-header">
              <span className="hs-label name">Daily Habits</span>
              <span className="hs-label goals">Goals</span>
            </div>

            {/* Date header spacer */}
            <div className="habits-sidebar-date-spacer" />

            {/* Habit name rows */}
            {HABITS.map((h) => (
              <div className="habit-name-row" key={h.id}>
                <span className="habit-name">{h.name}</span>
                <span className="habit-goal">{h.goal}</span>
              </div>
            ))}
          </div>

          {/* RIGHT SCROLLABLE GRID */}
          <div
            className="habits-grid scroll-synced"
            ref={bottomScrollRef}
            onScroll={() => syncScroll("bottom")}
          >
            <div className="habits-grid-inner">
              {/* Date headers */}
              <div className="habits-date-header-row">
                {weeks.map((week, wi) => (
                  <div className="habits-week-header" key={wi}>
                    <div className="habits-week-title" data-week={wi + 1}>
                      Week {wi + 1}
                    </div>
                    <div className="habits-days-row">
                      {week.days.map((d, di) => (
                        <div
                          className={`habits-day-cell ${d.date === todayDate ? "today" : ""}`}
                          key={di}
                        >
                          <span>{d.dayOfWeek}</span>
                          <span className="date-num">{d.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkbox rows */}
              {HABITS.map((h) => (
                <div className="checkbox-row" key={h.id}>
                  {weeks.map((week, wi) =>
                    week.days.map((d, di) => (
                      <div
                        className="checkbox-cell"
                        data-week={wi + 1}
                        key={`${wi}-${di}`}
                      >
                        <button
                          className={`habit-checkbox ${checks[h.id]?.[d.date] ? "checked" : ""}`}
                          onClick={() => toggleCheck(h.id, d.date)}
                          aria-label={`${h.name} - Day ${d.date}`}
                          type="button"
                        />
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
