"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Flame,
  Target,
  Zap,
  Calendar,
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number | string;
  suffix?: string;
  icon: "streak" | "target" | "xp" | "calendar";
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  color?: string;
  delay?: number;
}

const iconMap = {
  streak: Flame,
  target: Target,
  xp: Zap,
  calendar: Calendar,
};

const colorMap = {
  streak: { bg: "from-orange-500/10 to-red-500/10", text: "text-orange-400", glow: "shadow-orange-500/10" },
  target: { bg: "from-violet-500/10 to-purple-500/10", text: "text-violet-400", glow: "shadow-violet-500/10" },
  xp: { bg: "from-cyan-500/10 to-blue-500/10", text: "text-cyan-400", glow: "shadow-cyan-500/10" },
  calendar: { bg: "from-emerald-500/10 to-green-500/10", text: "text-emerald-400", glow: "shadow-emerald-500/10" },
};

function AnimatedNumber({ value, duration = 1000 }: { value: number; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // Ease out cubic
      setDisplayValue(Math.round(startValue + (value - startValue) * eased));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration]);

  return <>{displayValue}</>;
}

export function StatsCard({
  title,
  value,
  suffix,
  icon,
  trend,
  trendValue,
  delay = 0,
}: StatsCardProps) {
  const Icon = iconMap[icon];
  const colors = colorMap[icon];
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.1, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-5",
        "bg-bg-secondary border border-border-default",
        "card-hover group"
      )}
    >
      {/* Background gradient */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-50 transition-opacity duration-300 group-hover:opacity-80",
          colors.bg
        )}
      />

      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            {title}
          </span>
          <div
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center",
              "bg-bg-tertiary/50",
              colors.text
            )}
          >
            <Icon size={16} />
          </div>
        </div>

        <div className="flex items-end gap-1.5">
          <span className="text-3xl font-bold font-heading text-text-primary">
            {typeof value === "number" ? (
              <AnimatedNumber value={value} />
            ) : (
              value
            )}
          </span>
          {suffix && (
            <span className="text-sm font-medium text-text-muted mb-1">
              {suffix}
            </span>
          )}
        </div>

        {trend && trendValue && (
          <div className="flex items-center gap-1 mt-2">
            <TrendIcon
              size={12}
              className={cn(
                trend === "up" && "text-success",
                trend === "down" && "text-danger",
                trend === "neutral" && "text-text-muted"
              )}
            />
            <span
              className={cn(
                "text-xs font-medium",
                trend === "up" && "text-success",
                trend === "down" && "text-danger",
                trend === "neutral" && "text-text-muted"
              )}
            >
              {trendValue}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
