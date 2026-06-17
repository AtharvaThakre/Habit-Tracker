"use client";

import { useSession } from "next-auth/react";
import { useStats } from "@/hooks/use-habits";
import { StatsCard } from "@/components/analytics/stats-card";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { getLevelTitle } from "@/lib/constants";
import { User, Mail, Calendar } from "lucide-react";

export default function ProfilePage() {
  const { data: session } = useSession();
  const { data: stats } = useStats();
  const overview = stats?.overview;
  const level = overview?.level ?? 1;
  const xp = overview?.xp ?? 0;
  const xpForNext = overview?.xpForNext ?? 100;
  const xpProgress = overview?.xpProgress ?? 0;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-heading text-text-primary">Profile</h1>
      </div>

      {/* User Info */}
      <Card variant="gradient">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-violet to-accent-purple flex items-center justify-center text-2xl font-bold text-white">
            {session?.user?.name?.[0]?.toUpperCase() || "?"}
          </div>
          <div>
            <h2 className="text-xl font-bold font-heading text-text-primary">
              {session?.user?.name || "User"}
            </h2>
            <p className="text-sm text-text-muted flex items-center gap-1">
              <Mail size={14} /> {session?.user?.email}
            </p>
          </div>
        </div>
      </Card>

      {/* Level & XP */}
      <Card>
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Level Progress</h3>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-xl bg-accent-violet/10 flex items-center justify-center text-xl font-bold font-mono text-accent-violet">
            {level}
          </div>
          <div>
            <p className="text-lg font-bold text-text-primary font-heading">{getLevelTitle(level)}</p>
            <p className="text-xs text-text-muted">{xp} XP total</p>
          </div>
        </div>
        <div className="w-full bg-bg-tertiary rounded-full h-2.5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((xpProgress / xpForNext) * 100, 100)}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-accent-violet to-accent-purple"
          />
        </div>
        <p className="text-xs text-text-muted mt-1">{xpProgress}/{xpForNext} XP to next level</p>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <StatsCard title="Total Habits" value={overview?.totalHabits ?? 0} icon="target" delay={0} />
        <StatsCard title="Current Streak" value={overview?.currentStreak ?? 0} suffix="days" icon="streak" delay={1} />
      </div>
    </div>
  );
}
