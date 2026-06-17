"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

interface CardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: "default" | "glass" | "gradient" | "glow";
  hover?: boolean;
  className?: string;
}

export function Card({
  children,
  variant = "default",
  hover = true,
  className,
  ...props
}: CardProps) {
  const variantClasses = {
    default: "bg-bg-secondary border border-border-default",
    glass: "glass",
    gradient: "gradient-border",
    glow: "bg-bg-secondary border border-border-default glow-violet",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "rounded-2xl p-5",
        variantClasses[variant],
        hover && "card-hover",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-between mb-4", className)}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "text-sm font-semibold text-text-secondary uppercase tracking-wider",
        className
      )}
    >
      {children}
    </h3>
  );
}
